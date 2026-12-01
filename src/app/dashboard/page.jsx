'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Users,
  FolderKanban,
  CheckSquare,
  TrendingUp,
  Clock,
  SlidersHorizontal,
  Award,
  Camera,
  CheckCircle2,
  Sparkles,
  Send,
  X,
  History,
  Loader2,
  ClipboardList,
} from 'lucide-react';
import AvatarUploader from '@/components/common/AvatarUploader';
import UserAvatar from '@/components/common/UserAvatar';

function formatRelativeTime(ts) {
  if (!ts) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(ts).getTime()) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(ts).toLocaleDateString();
}

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [dashboard, setDashboard] = useState({
    teams: [],
    assignedTasks: [],
    latestContribution: null,
    contributionHistory: [],
    myContributionPoints: 0,
  });
  const [loading, setLoading] = useState(true);

  // Task Status & "What I did" Update Modal state
  const [selectedTask, setSelectedTask] = useState(null);
  const [nextStatus, setNextStatus] = useState('IN_PROGRESS');
  const [statusNote, setStatusNote] = useState('');
  const [submittingStatus, setSubmittingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusError, setStatusError] = useState('');

  const loadDashboard = useCallback(async () => {
    try {
      const [meResult, projResult, dashResult] = await Promise.allSettled([
        fetch('/api/auth/me').then(r => (r.ok ? r.json() : null)),
        fetch('/api/projects').then(r => (r.ok ? r.json() : null)),
        fetch('/api/dashboard').then(r => (r.ok ? r.json() : null)),
      ]);

      if (meResult.status === 'fulfilled' && meResult.value?.authenticated) {
        setUser(meResult.value.user);
      }

      if (projResult.status === 'fulfilled' && projResult.value?.projects) {
        setProjects(projResult.value.projects);
      }

      if (dashResult.status === 'fulfilled' && dashResult.value && !dashResult.value.error) {
        setDashboard(dashResult.value);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();

    const handleUserUpdated = (e) => {
      if (e.detail) setUser(e.detail);
    };
    window.addEventListener('teamsync-user-updated', handleUserUpdated);
    return () => window.removeEventListener('teamsync-user-updated', handleUserUpdated);
  }, [loadDashboard]);

  const openStatusModal = (task) => {
    setSelectedTask(task);
    setNextStatus(task.status === 'TODO' ? 'IN_PROGRESS' : task.status === 'IN_PROGRESS' ? 'COMPLETED' : task.status);
    setStatusNote('');
    setStatusError('');
  };

  const handleSubmitStatusUpdate = async (e) => {
    e.preventDefault();
    if (!selectedTask) return;
    if (!statusNote.trim()) {
      setStatusError('Please describe what you worked on or completed.');
      return;
    }

    setSubmittingStatus(true);
    setStatusError('');
    try {
      const res = await fetch(`/api/teams/${selectedTask.teamId}/tasks`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskId: selectedTask.id,
          status: nextStatus,
          statusNote: statusNote.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatusError(data.error || 'Failed to update task status');
        return;
      }

      setSelectedTask(null);
      setStatusNote('');
      setStatusMessage('Work update saved and recorded in Latest Contribution & History!');
      setTimeout(() => setStatusMessage(''), 4500);
      await loadDashboard();
    } catch (err) {
      setStatusError(err.message || 'Network error while updating status');
    } finally {
      setSubmittingStatus(false);
    }
  };

  const assignedTasks = dashboard.assignedTasks || [];
  const openAssignedCount = assignedTasks.filter(t => t.status !== 'COMPLETED').length;
  const activeTeam = dashboard.teams?.[0] || null;
  const latestContribution = dashboard.latestContribution;
  const contributionHistory = dashboard.contributionHistory || [];

  return (
    <div style={{ padding: '36px 0 80px 0' }}>
      <div className="container">
        {/* Welcome Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {user && (
              <AvatarUploader
                user={user}
                compact
                onSaved={(updatedUser) => setUser(updatedUser)}
              />
            )}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                <span>Workspace</span>
                <span>/</span>
                <span style={{ color: 'var(--primary)', fontWeight: '600' }}>Project & Student Dashboard</span>
              </div>
              <h1 style={{ fontSize: '1.9rem', fontWeight: '800', letterSpacing: '-0.025em', color: 'var(--text-primary)' }}>
                Welcome back, {user ? user.name.split(' ')[0] : 'Student'}
              </h1>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Track work assigned to you, submit status updates, and view live contribution history.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/admin" className="btn btn-secondary">
              <History size={15} />
              <span>Project History</span>
            </Link>
            <Link href="/projects/new" className="btn btn-secondary">
              <FolderKanban size={15} />
              <span>New Project</span>
            </Link>
            <Link href="/projects/proj-teamsync/matches" className="btn btn-primary">
              <SlidersHorizontal size={15} />
              <span>Team Matcher</span>
            </Link>
          </div>
        </div>

        {/* Status Confirmation Banner */}
        {statusMessage && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 16px',
            backgroundColor: '#f0fdf4',
            color: '#15803d',
            border: '1px solid #86efac',
            borderRadius: '10px',
            marginBottom: '20px',
            fontSize: '0.875rem',
            fontWeight: '600',
          }}>
            <CheckCircle2 size={17} />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Profile Photo & Identity Sync Card */}
        {!loading && user ? (
          <AvatarUploader
            user={user}
            onSaved={(updatedUser) => setUser(updatedUser)}
          />
        ) : !loading && !user ? (
          <div
            className="card"
            style={{
              padding: '16px 20px',
              marginBottom: '26px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              backgroundColor: '#fbf0eb',
              borderColor: '#f2cebe',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#c25e38',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Camera size={18} />
              </div>
              <div>
                <div style={{ fontWeight: '700', fontSize: '0.925rem', color: '#1c1917' }}>
                  Sign in to view tasks assigned to you and upload your profile photo
                </div>
                <div style={{ fontSize: '0.8rem', color: '#57534e' }}>
                  Your assigned project tasks, status updates, and photo sync seamlessly across TeamSync.
                </div>
              </div>
            </div>
            <Link href="/login?redirect=/dashboard" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.825rem' }}>
              Sign in now
            </Link>
          </div>
        ) : null}

        {/* 4 Core Metric Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '30px',
        }}>
          <div className="card" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Active Teams</span>
              <Users size={16} color="var(--primary)" />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-primary)' }}>
              {user ? `${dashboard.teams.length} Team${dashboard.teams.length === 1 ? '' : 's'}` : '1 Team'}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {activeTeam ? activeTeam.name : 'Alpha Core Innovators'}
            </div>
          </div>

          <div className="card" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Work For You</span>
              <CheckSquare size={16} color="var(--primary)" />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--primary)' }}>
              {user ? `${openAssignedCount} Open` : '—'}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {user ? `${assignedTasks.length} total assigned tasks` : 'Sign in to view your tasks'}
            </div>
          </div>

          <div className="card" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Weekly Availability</span>
              <Clock size={16} color="var(--success)" />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--success)' }}>
              {user?.studentProfile?.weeklyAvailabilityHours || 18} hrs/wk
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>Optimal sprint allocation</div>
          </div>

          <div className="card" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Your Contributions</span>
              <Award size={16} color="var(--warning)" />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-primary)' }}>
              {user ? `${dashboard.myContributionPoints} pts` : '4.9 pts'}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {contributionHistory.length} verified team events
            </div>
          </div>
        </div>

        {/* 2 Column Section: Assigned Work For You & Latest Contribution + History */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '24px',
          marginBottom: '30px',
        }}>
          {/* LEFT: WORK ASSIGNED FOR YOU */}
          <div className="card" style={{ padding: '22px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ClipboardList size={18} color="var(--primary)" />
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Work Assigned For You</h3>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Tasks teammates assigned to you — update your progress & status here
                </p>
              </div>
              {activeTeam && (
                <Link href={`/teams/${activeTeam.id}/tasks`} className="btn btn-secondary" style={{ padding: '5px 10px', fontSize: '0.75rem' }}>
                  Task Board
                </Link>
              )}
            </div>

            {!user ? (
              <div style={{ padding: '28px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                Sign in to view project tasks assigned specifically to you.
              </div>
            ) : assignedTasks.length === 0 ? (
              <div style={{ padding: '28px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', background: '#faf8f5', borderRadius: '10px' }}>
                No tasks assigned to you yet. Check your{' '}
                <Link href={activeTeam ? `/teams/${activeTeam.id}/tasks` : '/projects'} style={{ color: '#c25e38', fontWeight: '600' }}>
                  team task board
                </Link>{' '}
                to pick up work.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '420px', overflowY: 'auto' }}>
                {assignedTasks.map(task => {
                  const isDone = task.status === 'COMPLETED';
                  const statusBadgeClass =
                    task.status === 'COMPLETED'
                      ? 'badge-success'
                      : task.status === 'IN_REVIEW'
                        ? 'badge-warning'
                        : task.status === 'IN_PROGRESS'
                          ? 'badge-primary'
                          : 'badge-gray';

                  return (
                    <div
                      key={task.id}
                      style={{
                        padding: '14px',
                        border: task.status === 'TODO' ? '1.5px solid #f2cebe' : '1px solid var(--border-light)',
                        backgroundColor: task.status === 'TODO' ? '#fffaf7' : '#ffffff',
                        borderRadius: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', marginBottom: '5px' }}>
                            <span className={`badge ${task.priority === 'URGENT' || task.priority === 'HIGH' ? 'badge-danger' : 'badge-primary'}`} style={{ fontSize: '0.65rem' }}>
                              {task.priority}
                            </span>
                            <span className={`badge ${statusBadgeClass}`} style={{ fontSize: '0.65rem' }}>
                              {task.status.replace('_', ' ')}
                            </span>
                            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                              • {task.estimatedHours || 4}h est.
                            </span>
                          </div>
                          <div style={{ fontWeight: '700', fontSize: '0.95rem', color: '#1c1917' }}>
                            {task.title}
                          </div>
                        </div>
                      </div>

                      {task.description && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                          {task.description}
                        </div>
                      )}

                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', paddingTop: '8px', borderTop: '1px solid var(--border-light)' }}>
                        <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                          <span>From <strong>{task.createdByName || 'Teammate'}</strong></span>
                          <span> • {task.projectTitle || task.teamName}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            type="button"
                            onClick={() => openStatusModal(task)}
                            className={isDone ? 'btn btn-secondary' : 'btn btn-primary'}
                            style={{ padding: '5px 11px', fontSize: '0.75rem' }}
                          >
                            <Send size={12} />
                            <span>{isDone ? 'Add Follow-up Update' : 'Give Status Update'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: LATEST CONTRIBUTION & FULL CONTRIBUTION HISTORY */}
          <div className="card" style={{ padding: '22px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <History size={18} color="var(--primary)" />
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Latest Contribution & History</h3>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Real-time log of teammate work updates, completed tasks, and points
                </p>
              </div>
              {activeTeam && (
                <Link href={`/teams/${activeTeam.id}/analytics`} className="btn btn-secondary" style={{ padding: '5px 10px', fontSize: '0.75rem' }}>
                  <TrendingUp size={13} />
                  <span>Analytics</span>
                </Link>
              )}
            </div>

            {!user ? (
              <div style={{ padding: '28px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                Sign in to view your latest contributions and full team activity history.
              </div>
            ) : !latestContribution ? (
              <div style={{ padding: '28px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', background: '#faf8f5', borderRadius: '10px' }}>
                No contributions recorded yet. Update a task status to log your first contribution!
              </div>
            ) : (
              <>
                {/* Featured Latest Contribution Card */}
                <div style={{
                  padding: '14px 16px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #fbf0eb 0%, #fffaf7 100%)',
                  border: '1.5px solid #f2cebe',
                  marginBottom: '16px',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      fontSize: '0.7rem',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: '#c25e38',
                    }}>
                      <Sparkles size={12} />
                      <span>Latest Contribution</span>
                    </span>
                    <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                      +{latestContribution.weight} pts • {formatRelativeTime(latestContribution.timestamp)}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <UserAvatar
                      user={latestContribution.user}
                      name={latestContribution.userName || latestContribution.user?.name || 'Teammate'}
                      size={34}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#1c1917' }}>
                        {latestContribution.title}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#44403c', marginTop: '3px', lineHeight: 1.45 }}>
                        {latestContribution.details}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#78716c', marginTop: '5px' }}>
                        By <strong>{latestContribution.user?.name || latestContribution.userName || 'Teammate'}</strong>
                        {latestContribution.projectTitle ? ` • ${latestContribution.projectTitle}` : ''}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contribution History Timeline */}
                <div style={{ fontSize: '0.725rem', fontWeight: '700', textTransform: 'uppercase', color: '#78716c', letterSpacing: '0.05em', marginBottom: '8px' }}>
                  Contribution History ({contributionHistory.length})
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', maxHeight: '260px', overflowY: 'auto', paddingRight: '4px' }}>
                  {contributionHistory.map((evt, idx) => (
                    <div
                      key={`${evt.id}-${idx}`}
                      style={{
                        padding: '10px 12px',
                        border: '1px solid var(--border-light)',
                        borderRadius: '10px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '10px',
                        backgroundColor: '#ffffff',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1 }}>
                        <UserAvatar
                          user={evt.user}
                          name={evt.userName || evt.user?.name || 'Teammate'}
                          size={28}
                        />
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '0.825rem', color: '#1c1917' }}>
                            {evt.title}
                          </div>
                          <div style={{ fontSize: '0.76rem', color: '#57534e', marginTop: '2px' }}>
                            {evt.details}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: '#a8a29e', marginTop: '3px' }}>
                            {evt.user?.name || evt.userName || 'Teammate'} • {formatRelativeTime(evt.timestamp)}
                          </div>
                        </div>
                      </div>
                      <span className="badge badge-gray" style={{ fontSize: '0.68rem', whiteSpace: 'nowrap' }}>
                        +{evt.weight} pts
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Active Teams & Recommended Capstone Projects */}
        <div className="card" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Recommended Projects for Your Competencies</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Matching your skills in React, Next.js, PostgreSQL, and Node.js
              </p>
            </div>
            <Link href="/projects" className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.825rem' }}>
              View All ({projects.length})
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
            {projects.slice(0, 3).map(p => (
              <div key={p.id} style={{ padding: '14px', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column' }}>
                <span className="badge badge-primary" style={{ alignSelf: 'flex-start', marginBottom: '8px' }}>{p.category}</span>
                <h4 style={{ fontSize: '0.925rem', fontWeight: '700', marginBottom: '4px' }}>{p.title}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '12px', flex: 1 }}>
                  {p.description?.slice(0, 85)}...
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '9px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Team: {p.expectedTeamSize} members</span>
                  <Link href={`/projects/${p.id}/matches`} className="btn btn-primary" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
                    View Matches
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal: Give Status & Log What You Did */}
      {selectedTask && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'rgba(28, 25, 23, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => !submittingStatus && setSelectedTask(null)}
        >
          <div
            className="card"
            style={{ width: '100%', maxWidth: '480px', padding: '26px', backgroundColor: '#ffffff' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div>
                <span className="badge badge-primary" style={{ fontSize: '0.68rem', marginBottom: '6px' }}>
                  Task Status & Contribution Log
                </span>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: '#1c1917' }}>
                  {selectedTask.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => !submittingStatus && setSelectedTask(null)}
                style={{ padding: '6px', color: '#78716c' }}
              >
                <X size={18} />
              </button>
            </div>

            {statusError && (
              <div style={{
                padding: '9px 12px',
                backgroundColor: '#fef2f2',
                color: '#991b1b',
                border: '1px solid #fecaca',
                borderRadius: '8px',
                fontSize: '0.8rem',
                marginBottom: '12px',
              }}>
                {statusError}
              </div>
            )}

            <form onSubmit={handleSubmitStatusUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '5px', color: '#44403c' }}>
                  Updated Status
                </label>
                <select
                  value={nextStatus}
                  onChange={e => setNextStatus(e.target.value)}
                >
                  <option value="IN_PROGRESS">In Progress (+0.5 pts)</option>
                  <option value="IN_REVIEW">In Review / Ready for Peer Check (+1.0 pts)</option>
                  <option value="COMPLETED">Completed (+1.5 pts)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '5px', color: '#44403c' }}>
                  What did you do? (Appears in Contribution History) *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Built responsive login UI, integrated bcrypt & JWT cookie auth, tested with demo user..."
                  value={statusNote}
                  onChange={e => setStatusNote(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
                <button
                  type="button"
                  disabled={submittingStatus}
                  onClick={() => setSelectedTask(null)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingStatus}
                  className="btn btn-primary"
                >
                  {submittingStatus ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Saving Update...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={15} />
                      <span>Save Status & Contribution</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
