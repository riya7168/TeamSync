'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ShieldAlert,
  Users,
  FolderKanban,
  CheckCircle2,
  Award,
  Search,
  Calendar,
  Clock,
  History,
  ChevronRight,
  Sparkles,
  Plus,
  X,
  ArrowUpRight,
  CheckSquare,
} from 'lucide-react';
import UserAvatar from '@/components/common/UserAvatar';

function formatRelativeTime(ts) {
  if (!ts) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(ts).getTime()) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(ts).toLocaleDateString();
}

function getDeadlineMeta(deadline) {
  if (!deadline) return { label: 'No deadline set', sub: '', urgent: false };
  const dateObj = new Date(deadline);
  const formatted = dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const diffDays = Math.ceil((dateObj.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) {
    return { label: formatted, sub: `${Math.abs(diffDays)}d past due`, urgent: true };
  }
  if (diffDays === 0) {
    return { label: formatted, sub: 'Due today', urgent: true };
  }
  return { label: formatted, sub: `${diffDays}d remaining`, urgent: diffDays <= 7 };
}

function getStatusBadgeStyle(status) {
  switch ((status || '').toUpperCase()) {
    case 'IN_PROGRESS':
      return { bg: '#dcfce7', color: '#15803d', border: '#86efac', label: 'In Progress' };
    case 'RECRUITING':
      return { bg: '#fbf0eb', color: '#c25e38', border: '#f2cebe', label: 'Recruiting' };
    case 'COMPLETED':
      return { bg: '#e0f2fe', color: '#0369a1', border: '#bae6fd', label: 'Completed' };
    default:
      return { bg: '#f5f5f4', color: '#57534e', border: '#d6d3d1', label: status || 'Active' };
  }
}

export default function AdminPage() {
  const [candidates, setCandidates] = useState([]);
  const [projects, setProjects] = useState([]);
  const [summary, setSummary] = useState({
    totalProjects: 0,
    ongoingCount: 0,
    inProgressCount: 0,
    recruitingCount: 0,
    completedCount: 0,
    totalActiveMembers: 0,
    totalContributions: 0,
  });
  const [loading, setLoading] = useState(true);

  // Project History Filter, Search & Selected Project State
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [projectSearch, setProjectSearch] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  useEffect(() => {
    async function loadAdminData() {
      try {
        const [historyRes, matchRes] = await Promise.all([
          fetch('/api/admin/projects', { cache: 'no-store' }).then(r => r.json()),
          fetch('/api/projects/proj-teamsync/matches').then(r => r.json()),
        ]);

        if (historyRes.projects) {
          setProjects(historyRes.projects);
        }
        if (historyRes.summary) {
          setSummary(historyRes.summary);
        }
        if (matchRes.recommendations) {
          const all = matchRes.recommendations.flatMap(r => r.members);
          const map = new Map();
          all.forEach(m => map.set(m.id, m));
          setCandidates(Array.from(map.values()));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadAdminData();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      if (statusFilter === 'ONGOING' && !p.isOngoing) return false;
      if (statusFilter === 'IN_PROGRESS' && p.status !== 'IN_PROGRESS') return false;
      if (statusFilter === 'RECRUITING' && p.status !== 'RECRUITING') return false;
      if (statusFilter === 'COMPLETED' && p.status !== 'COMPLETED') return false;

      if (projectSearch.trim()) {
        const q = projectSearch.toLowerCase();
        const matchesTitle = (p.title || '').toLowerCase().includes(q);
        const matchesCat = (p.category || '').toLowerCase().includes(q);
        const matchesOwner = (p.owner?.name || '').toLowerCase().includes(q);
        if (!matchesTitle && !matchesCat && !matchesOwner) return false;
      }
      return true;
    });
  }, [projects, statusFilter, projectSearch]);

  const selectedProject = useMemo(
    () => projects.find(p => p.id === selectedProjectId) || null,
    [projects, selectedProjectId]
  );

  const maxMemberPoints = useMemo(() => {
    if (!selectedProject || !selectedProject.members?.length) return 1;
    return Math.max(
      1,
      ...selectedProject.members.map(m => Number(m.contributionPoints || 0))
    );
  }, [selectedProject]);

  return (
    <div style={{ padding: '40px 0 80px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '16px',
          marginBottom: '28px',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
              <span>Team Owner &amp; Administration</span>
              <span>/</span>
              <span style={{ color: 'var(--primary)', fontWeight: '600' }}>Project History &amp; Evaluation Hub</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShieldAlert size={28} color="var(--primary)" />
              <h1 style={{ fontSize: '2.1rem', fontWeight: '800', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                Team Owner &amp; Project Oversight
              </h1>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Monitor ongoing projects, inspect project deadlines, active members, and team contributions in real time.
            </p>
          </div>

          <Link href="/projects/new" className="btn btn-primary" style={{ padding: '10px 18px' }}>
            <Plus size={16} />
            <span>Launch New Project</span>
          </Link>
        </div>

        {/* System & Project Health Indicators */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '18px',
          marginBottom: '30px',
        }}>
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>
                Ongoing Projects
              </span>
              <FolderKanban size={17} color="var(--primary)" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary)', marginTop: '6px' }}>
              {loading ? '—' : `${summary.ongoingCount} Going On`}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {summary.inProgressCount} In Progress • {summary.recruitingCount} Recruiting ({summary.totalProjects} total)
            </div>
          </div>

          <div className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>
                Enrolled Members
              </span>
              <Users size={17} color="var(--accent)" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--accent)', marginTop: '6px' }}>
              {loading ? '—' : `${summary.totalActiveMembers} Active`}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Assigned across ongoing project teams
            </div>
          </div>

          <div className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>
                Recorded Contributions
              </span>
              <Award size={17} color="var(--success)" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--success)', marginTop: '6px' }}>
              {loading ? '—' : `${summary.totalContributions} Updates`}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Verified task progress &amp; deliverables
            </div>
          </div>

          <div className="card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>
                Candidate Pool
              </span>
              <CheckCircle2 size={17} color="#c25e38" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: '#c25e38', marginTop: '6px' }}>
              {candidates.length > 0 ? candidates.length : 23} Students
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Available for project matching
            </div>
          </div>
        </div>

        {/* PROJECT HISTORY & ONGOING PROJECTS INSPECTOR */}
        <div className="card" style={{ padding: '24px', marginBottom: '32px' }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '14px',
            marginBottom: '18px',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <History size={20} color="var(--primary)" />
                <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                  Project History &amp; Ongoing Projects
                </h2>
                <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>
                  {summary.ongoingCount} Ongoing
                </span>
              </div>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                Click any project below to view its title, active members, submission deadline, and contribution history.
              </p>
            </div>

            {/* Filter Pills */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {[
                { key: 'ALL', label: `All (${projects.length})` },
                { key: 'ONGOING', label: `Ongoing (${summary.ongoingCount})` },
                { key: 'IN_PROGRESS', label: `In Progress (${summary.inProgressCount})` },
                { key: 'RECRUITING', label: `Recruiting (${summary.recruitingCount})` },
                ...(summary.completedCount > 0
                  ? [{ key: 'COMPLETED', label: `Completed (${summary.completedCount})` }]
                  : []),
              ].map(tab => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`btn ${statusFilter === tab.key ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar for filtering many projects */}
          <div style={{ position: 'relative', marginBottom: '18px' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              placeholder="Search project history by title, category, or owner..."
              value={projectSearch}
              onChange={e => setProjectSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px 9px 36px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-medium)',
                backgroundColor: 'var(--bg-subtle)',
                fontSize: '0.875rem',
              }}
            />
          </div>

          {loading ? (
            <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
              Loading ongoing projects and contribution history...
            </div>
          ) : filteredProjects.length === 0 ? (
            <div style={{
              padding: '40px 20px',
              textAlign: 'center',
              backgroundColor: 'var(--bg-subtle)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-muted)',
            }}>
              No projects match this filter.
            </div>
          ) : (
            <div
              className={selectedProject ? 'admin-history-split' : 'admin-history-full'}
              style={{
                display: 'grid',
                gridTemplateColumns: selectedProject ? 'minmax(300px, 1fr) minmax(340px, 1.35fr)' : '1fr',
                gap: '20px',
                alignItems: 'start',
              }}
            >
              {/* Left Column: Clickable Project List */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                maxHeight: '620px',
                overflowY: 'auto',
                paddingRight: '4px',
              }}>
                {filteredProjects.map(project => {
                  const isSelected = project.id === selectedProjectId;
                  const badge = getStatusBadgeStyle(project.status);
                  const deadlineInfo = getDeadlineMeta(project.deadline);

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() =>
                        setSelectedProjectId(prev => (prev === project.id ? null : project.id))
                      }
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '15px 16px',
                        borderRadius: '12px',
                        border: isSelected
                          ? '1.5px solid var(--primary)'
                          : '1px solid var(--border-light)',
                        backgroundColor: isSelected ? '#fbf0eb' : '#ffffff',
                        boxShadow: isSelected ? '0 4px 14px rgba(194, 94, 56, 0.12)' : 'none',
                        transition: 'all 0.15s ease',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '10px',
                        marginBottom: '8px',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                          <span className="badge badge-secondary" style={{ fontSize: '0.68rem' }}>
                            {project.category}
                          </span>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '2px 8px',
                              borderRadius: '9999px',
                              fontSize: '0.68rem',
                              fontWeight: '700',
                              backgroundColor: badge.bg,
                              color: badge.color,
                              border: `1px solid ${badge.border}`,
                            }}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <ChevronRight
                          size={16}
                          color={isSelected ? 'var(--primary)' : 'var(--text-muted)'}
                          style={{
                            flexShrink: 0,
                            transform: isSelected ? 'rotate(90deg)' : 'none',
                            transition: 'transform 0.15s ease',
                          }}
                        />
                      </div>

                      <div style={{
                        fontWeight: '700',
                        fontSize: '0.98rem',
                        color: 'var(--text-primary)',
                        marginBottom: '10px',
                        lineHeight: 1.35,
                      }}>
                        {project.title}
                      </div>

                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '14px',
                        fontSize: '0.78rem',
                        color: 'var(--text-secondary)',
                      }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                          <Users size={13} color="var(--primary)" />
                          <strong>{project.memberCount}</strong>/{project.expectedTeamSize} Members
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                          <Calendar size={13} color={deadlineInfo.urgent ? '#b45309' : 'var(--text-muted)'} />
                          Deadline: <strong>{deadlineInfo.label}</strong>
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                          <Award size={13} color="var(--success)" />
                          <strong>{project.contributionStats.totalPoints} pts</strong> ({project.contributionStats.totalEvents} logs)
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Selected Project Detail Drawer */}
              {selectedProject && (
                <div
                  style={{
                    border: '1.5px solid #f2cebe',
                    borderRadius: '14px',
                    backgroundColor: '#fffdfb',
                    padding: '22px',
                  }}
                >
                  {/* Top Title + Close */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                    marginBottom: '14px',
                  }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '6px' }}>
                        <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                          {selectedProject.category}
                        </span>
                        <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                          {getStatusBadgeStyle(selectedProject.status).label}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1c1917', lineHeight: 1.3 }}>
                        {selectedProject.title}
                      </h3>
                      {selectedProject.owner && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '7px',
                          marginTop: '8px',
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)',
                        }}>
                          <UserAvatar user={selectedProject.owner} size={22} />
                          <span>Project Owner: <strong>{selectedProject.owner.name}</strong></span>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(null)}
                      style={{
                        padding: '6px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-muted)',
                      }}
                      title="Close project details"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <p style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                    marginBottom: '18px',
                  }}>
                    {selectedProject.description}
                  </p>

                  {/* 4 Key Detail Boxes: Members, Deadline, Contribution, Task Progress */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: '10px',
                    marginBottom: '20px',
                  }}>
                    <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#ffffff', border: '1px solid var(--border-light)' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Members
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary)', marginTop: '3px' }}>
                        {selectedProject.memberCount} Members
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Target size: {selectedProject.expectedTeamSize}
                      </div>
                    </div>

                    <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#ffffff', border: '1px solid var(--border-light)' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Deadline
                      </div>
                      <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1c1917', marginTop: '5px' }}>
                        {getDeadlineMeta(selectedProject.deadline).label}
                      </div>
                      <div style={{
                        fontSize: '0.72rem',
                        color: getDeadlineMeta(selectedProject.deadline).urgent ? '#b45309' : 'var(--text-muted)',
                        fontWeight: getDeadlineMeta(selectedProject.deadline).urgent ? '600' : '400',
                      }}>
                        {getDeadlineMeta(selectedProject.deadline).sub || 'Scheduled'}
                      </div>
                    </div>

                    <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#ffffff', border: '1px solid var(--border-light)' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Contributions
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--success)', marginTop: '3px' }}>
                        {selectedProject.contributionStats.totalPoints} pts
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {selectedProject.contributionStats.totalEvents} verified events
                      </div>
                    </div>

                    <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#ffffff', border: '1px solid var(--border-light)' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Tasks Done
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1c1917', marginTop: '3px' }}>
                        {selectedProject.taskStats.completed}/{selectedProject.taskStats.total}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {selectedProject.taskStats.completionPercent}% complete
                      </div>
                    </div>
                  </div>

                  {/* Member Roster & Individual Contributions */}
                  <div style={{ marginBottom: '20px' }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '10px',
                    }}>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#1c1917' }}>
                        Team Members &amp; Contribution Share ({selectedProject.memberCount})
                      </h4>
                    </div>

                    {selectedProject.members.length === 0 ? (
                      <div style={{
                        padding: '14px',
                        borderRadius: '10px',
                        backgroundColor: 'var(--bg-subtle)',
                        fontSize: '0.82rem',
                        color: 'var(--text-muted)',
                      }}>
                        No members enrolled in a team yet. Use Intelligent Match to invite teammates.
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {selectedProject.members.map(m => {
                          const barWidth = Math.round((m.contributionPoints / maxMemberPoints) * 100);
                          return (
                            <div
                              key={m.userId}
                              style={{
                                padding: '10px 12px',
                                borderRadius: '10px',
                                backgroundColor: '#ffffff',
                                border: '1px solid var(--border-light)',
                              }}
                            >
                              <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '10px',
                                marginBottom: '6px',
                              }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                                  <UserAvatar user={m.user} size={28} />
                                  <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.85rem', color: '#1c1917' }}>
                                      {m.user?.name}
                                    </div>
                                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                      {m.role} • {m.tasksCompleted} tasks completed
                                    </div>
                                  </div>
                                </div>
                                <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                                  {m.contributionPoints} pts ({m.contributionCount})
                                </span>
                              </div>
                              <div style={{
                                height: '5px',
                                borderRadius: '9999px',
                                backgroundColor: '#f2eee6',
                                overflow: 'hidden',
                              }}>
                                <div style={{
                                  height: '100%',
                                  width: `${m.contributionPoints > 0 ? Math.max(8, barWidth) : 0}%`,
                                  backgroundColor: 'var(--primary)',
                                  borderRadius: '9999px',
                                }} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Latest Contribution & Project History Log */}
                  <div style={{ marginBottom: '18px' }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#1c1917', marginBottom: '10px' }}>
                      Project Contribution Log
                    </h4>

                    {selectedProject.contributionStats.history.length === 0 ? (
                      <div style={{
                        padding: '14px',
                        borderRadius: '10px',
                        backgroundColor: 'var(--bg-subtle)',
                        fontSize: '0.82rem',
                        color: 'var(--text-muted)',
                      }}>
                        No contributions logged for this project yet.
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto', paddingRight: '4px' }}>
                        {selectedProject.contributionStats.history.map((evt, idx) => (
                          <div
                            key={`${evt.id}-${idx}`}
                            style={{
                              padding: '10px 12px',
                              borderRadius: '10px',
                              border: idx === 0 ? '1px solid #f2cebe' : '1px solid var(--border-light)',
                              backgroundColor: idx === 0 ? '#fbf0eb' : '#ffffff',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'flex-start',
                              gap: '10px',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '9px', flex: 1 }}>
                              <UserAvatar user={evt.user} size={26} />
                              <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                                  {idx === 0 && (
                                    <span style={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '3px',
                                      fontSize: '0.65rem',
                                      fontWeight: '800',
                                      color: '#c25e38',
                                      textTransform: 'uppercase',
                                    }}>
                                      <Sparkles size={10} />
                                      Latest
                                    </span>
                                  )}
                                  <span style={{ fontWeight: '700', fontSize: '0.82rem', color: '#1c1917' }}>
                                    {evt.title}
                                  </span>
                                </div>
                                {evt.details && (
                                  <div style={{ fontSize: '0.76rem', color: '#44403c', marginTop: '2px' }}>
                                    {evt.details}
                                  </div>
                                )}
                                <div style={{ fontSize: '0.68rem', color: '#78716c', marginTop: '3px' }}>
                                  By <strong>{evt.user?.name || 'Teammate'}</strong> • {formatRelativeTime(evt.timestamp)}
                                </div>
                              </div>
                            </div>
                            <span className="badge badge-secondary" style={{ fontSize: '0.68rem', whiteSpace: 'nowrap' }}>
                              +{evt.weight} pts
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    borderTop: '1px solid var(--border-light)',
                    paddingTop: '14px',
                  }}>
                    <Link
                      href={`/projects/${selectedProject.id}`}
                      className="btn btn-secondary"
                      style={{ fontSize: '0.8rem', padding: '8px 14px' }}
                    >
                      <span>Project Brief</span>
                      <ArrowUpRight size={14} />
                    </Link>
                    {selectedProject.teams?.[0] && (
                      <Link
                        href={`/teams/${selectedProject.teams[0].id}`}
                        className="btn btn-primary"
                        style={{ fontSize: '0.8rem', padding: '8px 14px' }}
                      >
                        <CheckSquare size={14} />
                        <span>Open Team Workspace</span>
                      </Link>
                    )}
                    <Link
                      href={`/projects/${selectedProject.id}/matches`}
                      className="btn btn-secondary"
                      style={{ fontSize: '0.8rem', padding: '8px 14px' }}
                    >
                      <Sparkles size={14} />
                      <span>Match Candidates</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Cohort Roster Table */}
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Student Cohort &amp; Competency Roster</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Profiles available for algorithmic matching and capstone formation</p>
            </div>
            <span className="badge badge-primary">Evaluation Benchmark Dataset</span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-medium)', textAlign: 'left', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '10px 12px' }}>Student</th>
                  <th style={{ padding: '10px 12px' }}>Department</th>
                  <th style={{ padding: '10px 12px' }}>Year</th>
                  <th style={{ padding: '10px 12px' }}>Availability</th>
                  <th style={{ padding: '10px 12px' }}>Top Skills</th>
                  <th style={{ padding: '10px 12px' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map(c => (
                  <tr key={c.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <UserAvatar user={c} size={32} />
                        <div>
                          <div style={{ fontWeight: '600' }}>{c.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>{c.studentProfile?.department}</td>
                    <td style={{ padding: '12px' }}>Year {c.studentProfile?.academicYear}</td>
                    <td style={{ padding: '12px' }}>{c.studentProfile?.weeklyAvailabilityHours || 15}h/wk</td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {(c.userSkills || []).slice(0, 3).map((s, i) => (
                          <span key={i} className="badge badge-secondary" style={{ fontSize: '0.7rem' }}>
                            {s.skill?.name || s.skillName} (L{s.proficiencyLevel})
                          </span>
                        ))}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span className="badge badge-success">Active</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .admin-history-split {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
