'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Users,
  CheckCircle2,
  AlertTriangle,
  FolderKanban,
  Sliders,
  ArrowRight,
  TrendingUp,
  Brain,
  Calendar,
  Layers,
  UserPlus,
  Check,
  Award,
  Clock,
  Code,
  ShieldCheck,
  Star,
  Search,
} from 'lucide-react';
import WhatIfSimulator from '@/components/matching/WhatIfSimulator';
import UserAvatar from '@/components/common/UserAvatar';

export default function ProjectMatchesPage({ params }) {
  const unwrappedParams = use(params);
  const projectId = unwrappedParams.id;

  const [project, setProject] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [topContributors, setTopContributors] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('contributors'); // 'contributors' (default), 'recommendations', or 'simulator'
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [addedMembers, setAddedMembers] = useState({});
  const [invitedMembers, setInvitedMembers] = useState({});
  const [addingId, setAddingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [projRes, matchRes] = await Promise.all([
          fetch(`/api/projects/${projectId}`).then(r => r.json()),
          fetch(`/api/projects/${projectId}/matches`).then(r => r.json()),
        ]);

        if (projRes.project) {
          setProject(projRes.project);
        }

        if (matchRes.recommendations) {
          setRecommendations(matchRes.recommendations);
        }

        if (matchRes.topContributors) {
          setTopContributors(matchRes.topContributors);
        }

        const allCandidates = matchRes.recommendations?.flatMap(r => r.members) || [];
        const candidateMap = new Map();
        allCandidates.forEach(c => candidateMap.set(c.id, c));
        setCandidates(Array.from(candidateMap.values()));
      } catch (err) {
        console.error('Error loading matches:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [projectId]);

  // Handle inviting contributor to project team
  const handleInviteCandidate = async (candidate) => {
    const teamId = project.teams?.[0]?.id;
    if (!teamId) {
      alert('No active team workspace found for this project yet. Please create or launch a team first.');
      return;
    }

    try {
      setAddingId(candidate.id);
      const role = candidate.matchedSkills?.[0]?.role || 'ENGINEER';
      const res = await fetch(`/api/teams/${teamId}/invitations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: candidate.id, role }),
      });

      if (res.status === 401) {
        alert('Please sign in to invite contributors to your project team.');
        window.location.href = `/login?redirect=/projects/${projectId}/matches`;
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        if (data.error?.toLowerCase().includes('already') || data.error?.toLowerCase().includes('pending')) {
          setInvitedMembers(prev => ({ ...prev, [candidate.id]: true }));
          alert(data.error);
        } else {
          alert(data.error || 'Failed to send invitation');
        }
        return;
      }

      setInvitedMembers(prev => ({ ...prev, [candidate.id]: true }));
      setSuccessMessage(`Invitation sent to ${candidate.name}! A notification has been delivered to their account with Accept & Decline options.`);
      setTimeout(() => setSuccessMessage(''), 6000);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Error sending invitation');
    } finally {
      setAddingId(null);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', padding: '28px 36px', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e7e2da', boxShadow: '0 8px 30px rgba(28, 25, 23, 0.05)' }}>
          <div style={{ fontWeight: '700', fontSize: '1.1rem', color: '#c25e38', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <Sparkles size={20} />
            <span>Computing Intelligent Multi-Factor Matches...</span>
          </div>
          <div style={{ fontSize: '0.85rem', color: '#78716c', marginTop: '8px' }}>
            Evaluating skill coverage, schedule overlap, and capacity across all candidates
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2>Project Not Found</h2>
        <Link href="/projects" className="btn btn-primary" style={{ marginTop: '16px' }}>Return to Projects</Link>
      </div>
    );
  }

  // Filter candidates by category pill
  const filteredContributors = topContributors.filter(c => {
    if (filterCategory === 'ALL') return true;
    if (filterCategory === 'FRONTEND') {
      const skills = (c.userSkills || []).map(us => (us.skill?.name || '').toLowerCase());
      return skills.some(s => s.includes('react') || s.includes('next') || s.includes('tailwind') || s.includes('figma'));
    }
    if (filterCategory === 'BACKEND') {
      const skills = (c.userSkills || []).map(us => (us.skill?.name || '').toLowerCase());
      return skills.some(s => s.includes('node') || s.includes('postgres') || s.includes('graphql') || s.includes('docker'));
    }
    if (filterCategory === 'HIGH_AVAIL') {
      return (c.weeklyHours || 0) >= 16;
    }
    return true;
  });

  const activeTeam = project.teams?.[0];

  return (
    <div style={{ padding: '40px 0 80px 0' }}>
      <div className="container">
        {/* Header Breadcrumbs & Title */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#78716c', marginBottom: '8px' }}>
            <Link href="/projects">Projects</Link>
            <span>/</span>
            <Link href={`/projects/${projectId}`}>{project.title}</Link>
            <span>/</span>
            <span style={{ color: '#c25e38', fontWeight: '600' }}>Intelligent Team Match Analysis</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Sparkles size={26} color="#c25e38" />
                <h1 style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.025em', color: '#1c1917' }}>
                  Intelligent Team Match Analysis
                </h1>
              </div>
              <p style={{ fontSize: '0.95rem', color: '#57534e', marginTop: '4px' }}>
                AI recommendation engine ranking top individual contributors and balanced cohorts for <strong style={{ color: '#1c1917' }}>{project.title}</strong>.
              </p>
            </div>

            {/* Navigation Tabs */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setActiveTab('contributors')}
                className={`btn ${activeTab === 'contributors' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '7px' }}
              >
                <Users size={16} />
                <span>Best Contributors ({topContributors.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('recommendations')}
                className={`btn ${activeTab === 'recommendations' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '7px' }}
              >
                <Brain size={16} />
                <span>Candidate Teams ({recommendations.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('simulator')}
                className={`btn ${activeTab === 'simulator' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '7px' }}
              >
                <Sliders size={16} />
                <span>What-If Simulator</span>
              </button>
            </div>
          </div>
        </div>

        {/* Success Alert Banner */}
        {successMessage && (
          <div style={{
            background: '#f0fdfa',
            border: '1px solid #99f6e4',
            color: '#0f766e',
            padding: '14px 20px',
            borderRadius: '12px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: '600',
            fontSize: '0.9rem',
          }}>
            <CheckCircle2 size={18} />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Project Required Competencies Strip */}
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '20px 24px',
          border: '1px solid #e7e2da',
          boxShadow: '0 4px 18px rgba(28, 25, 23, 0.04)',
          marginBottom: '28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#c25e38', marginBottom: '6px' }}>
              Project Target Competencies
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {(project.requirements || []).map((r, i) => (
                <span
                  key={i}
                  style={{
                    background: '#fbf0eb',
                    border: '1px solid #f2cebe',
                    color: '#c25e38',
                    padding: '4px 10px',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                    fontWeight: '600',
                  }}
                >
                  {r.skill?.name || r.skillName} (Lvl {r.minProficiency}+) • {r.roleName || 'Engineer'}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {activeTeam && (
              <a
                href={`/teams/${activeTeam.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '8px 16px', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Users size={15} />
                <span>Open Team Workspace ↗</span>
              </a>
            )}
          </div>
        </div>

        {/* TAB 1: BEST MATCHING CONTRIBUTORS (RANKED 1 THROUGH 15+) */}
        {activeTab === 'contributors' && (
          <div>
            {/* Filter Sub-bar */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '14px',
              marginBottom: '22px',
            }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setFilterCategory('ALL')}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    border: filterCategory === 'ALL' ? '1px solid #c25e38' : '1px solid #d6cfc5',
                    backgroundColor: filterCategory === 'ALL' ? '#fbf0eb' : '#ffffff',
                    color: filterCategory === 'ALL' ? '#c25e38' : '#57534e',
                    cursor: 'pointer',
                  }}
                >
                  All Candidates ({topContributors.length})
                </button>

                <button
                  type="button"
                  onClick={() => setFilterCategory('FRONTEND')}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    border: filterCategory === 'FRONTEND' ? '1px solid #c25e38' : '1px solid #d6cfc5',
                    backgroundColor: filterCategory === 'FRONTEND' ? '#fbf0eb' : '#ffffff',
                    color: filterCategory === 'FRONTEND' ? '#c25e38' : '#57534e',
                    cursor: 'pointer',
                  }}
                >
                  Frontend & React/Next
                </button>

                <button
                  type="button"
                  onClick={() => setFilterCategory('BACKEND')}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    border: filterCategory === 'BACKEND' ? '1px solid #c25e38' : '1px solid #d6cfc5',
                    backgroundColor: filterCategory === 'BACKEND' ? '#fbf0eb' : '#ffffff',
                    color: filterCategory === 'BACKEND' ? '#c25e38' : '#57534e',
                    cursor: 'pointer',
                  }}
                >
                  Backend & Database
                </button>

                <button
                  type="button"
                  onClick={() => setFilterCategory('HIGH_AVAIL')}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    border: filterCategory === 'HIGH_AVAIL' ? '1px solid #c25e38' : '1px solid #d6cfc5',
                    backgroundColor: filterCategory === 'HIGH_AVAIL' ? '#fbf0eb' : '#ffffff',
                    color: filterCategory === 'HIGH_AVAIL' ? '#c25e38' : '#57534e',
                    cursor: 'pointer',
                  }}
                >
                  High Availability (16+ hrs/wk)
                </button>
              </div>

              <div style={{ fontSize: '0.825rem', color: '#78716c', fontWeight: '500' }}>
                Showing <strong>{filteredContributors.length}</strong> qualified contributors
              </div>
            </div>

            {/* Candidate Cards Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
              gap: '20px',
            }}>
              {filteredContributors.map((candidate, idx) => {
                const isAlreadyMember = activeTeam?.members?.some(m => m.userId === candidate.id || m.user?.id === candidate.id);
                const isInvited = invitedMembers[candidate.id];
                const isLead = candidate.id === project.ownerId;

                return (
                  <div
                    key={candidate.id}
                    style={{
                      background: '#ffffff',
                      borderRadius: '16px',
                      border: '1px solid #e7e2da',
                      padding: '24px',
                      boxShadow: '0 4px 16px rgba(28, 25, 23, 0.04)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <div>
                      {/* Top Row: Rank & Match Score */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span
                            style={{
                              background: idx < 3 ? '#c25e38' : '#f2eee6',
                              color: idx < 3 ? '#ffffff' : '#57534e',
                              fontSize: '0.725rem',
                              fontWeight: '800',
                              padding: '3px 8px',
                              borderRadius: '6px',
                            }}
                          >
                            #{idx + 1}
                          </span>
                          <span style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: '#78716c' }}>
                            {candidate.department} • Year {candidate.academicYear}
                          </span>
                        </div>

                        {/* Fit Score Badge */}
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          background: '#fbf0eb',
                          border: '1px solid #f2cebe',
                          color: '#c25e38',
                          padding: '4px 10px',
                          borderRadius: '9999px',
                          fontWeight: '800',
                          fontSize: '0.85rem',
                          whiteSpace: 'nowrap',
                          flexShrink: 0,
                        }}>
                          <Sparkles size={13} />
                          <span>{candidate.matchFitScore}% Match</span>
                        </div>
                      </div>

                      {/* User Info Header */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                        <UserAvatar user={candidate} size={42} />

                        <div>
                          <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1c1917' }}>
                            {candidate.name}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: '#78716c' }}>
                            {candidate.email}
                          </div>
                        </div>
                      </div>

                      {/* Availability & Capacity Strip */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: '#faf8f5',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        border: '1px solid #e7e2da',
                        fontSize: '0.75rem',
                        color: '#57534e',
                        marginBottom: '14px',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={13} color="#c25e38" />
                          <span><strong>{candidate.weeklyHours} hrs/wk</strong> available</span>
                        </div>
                        <span>•</span>
                        <div>
                          <span>Verified Schedule Overlap</span>
                        </div>
                      </div>

                      {/* Matched & User-Owned Skills (Strictly Green Only) */}
                      {(() => {
                        const matchedList = candidate.matchedSkills || [];
                        const userOwnedList = (
                          candidate.ownedSkills ||
                          (candidate.userSkills || []).map(us => ({
                            name: us.skill?.name || us.skillName,
                            level: us.proficiencyLevel || 1,
                          }))
                        ).filter(s => s.name);
                        const greenSkills = matchedList.length > 0 ? matchedList : userOwnedList;
                        const showingDirectMatches = matchedList.length > 0;

                        return (
                          <>
                            <div style={{ marginBottom: '14px' }}>
                              <div style={{ fontSize: '0.725rem', fontWeight: '700', textTransform: 'uppercase', color: '#15803d', marginBottom: '6px' }}>
                                {showingDirectMatches ? 'Matched Project Skills' : 'User Verified Skills'}
                              </div>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                {greenSkills.map((sk, i) => (
                                  <span
                                    key={i}
                                    style={{
                                      background: '#dcfce7',
                                      border: '1px solid #86efac',
                                      color: '#15803d',
                                      padding: '3px 9px',
                                      borderRadius: '6px',
                                      fontSize: '0.725rem',
                                      fontWeight: '700',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '4px',
                                    }}
                                  >
                                    <CheckCircle2 size={12} color="#16a34a" />
                                    <span>
                                      {sk.name}: Lvl {sk.level}/5
                                      {showingDirectMatches && sk.matchType === 'SEMANTIC' && sk.relatedTo
                                        ? ` (≈ ${sk.relatedTo})`
                                        : showingDirectMatches && sk.requiredLevel
                                          ? ` (Req: ${sk.requiredLevel})`
                                          : ''}
                                    </span>
                                  </span>
                                ))}
                                {greenSkills.length === 0 && (
                                  <span style={{ fontSize: '0.75rem', color: '#78716c', fontStyle: 'italic' }}>
                                    No skills added to user profile yet
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Complementary Skills (only shown if matched skills were displayed above) */}
                            {showingDirectMatches && candidate.complementarySkills?.length > 0 && (
                              <div style={{ marginBottom: '14px' }}>
                                <div style={{ fontSize: '0.725rem', fontWeight: '700', textTransform: 'uppercase', color: '#78716c', marginBottom: '6px' }}>
                                  Additional Profile Skills
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                  {candidate.complementarySkills.map((cs, i) => (
                                    <span
                                      key={i}
                                      style={{
                                        background: '#faf8f5',
                                        border: '1px solid #e7e2da',
                                        color: '#57534e',
                                        padding: '2px 7px',
                                        borderRadius: '5px',
                                        fontSize: '0.7rem',
                                      }}
                                    >
                                      {cs.name} (Lvl {cs.level})
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </>
                        );
                      })()}

                      {/* AI Explainable Strengths & Factor Breakdown */}
                      <div style={{
                        background: '#fbfaf8',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #e7e2da',
                        fontSize: '0.75rem',
                        color: '#57534e',
                        marginBottom: '16px',
                        lineHeight: 1.5,
                      }}>
                        <div style={{ fontWeight: '700', color: '#1c1917', marginBottom: '4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <Sparkles size={12} color="#c25e38" />
                            <span>AI Match Explanation</span>
                          </span>
                        </div>
                        <div>{candidate.strengths?.join(' • ')}</div>
                        {candidate.scoreBreakdown && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px', paddingTop: '6px', borderTop: '1px dashed #e7e2da', fontSize: '0.68rem', color: '#78716c' }}>
                            <span>Skills: <strong>{candidate.scoreBreakdown.skillScore}%</strong></span>
                            <span>•</span>
                            <span>Avail: <strong>{candidate.scoreBreakdown.availabilityScore}%</strong></span>
                            <span>•</span>
                            <span>Role: <strong>{candidate.scoreBreakdown.roleScore}%</strong></span>
                            <span>•</span>
                            <span>Interest: <strong>{candidate.scoreBreakdown.interestScore}%</strong></span>
                            <span>•</span>
                            <span>Capacity: <strong>{candidate.scoreBreakdown.workloadScore}%</strong></span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Button: Invite Candidate to Project Team */}
                    <div style={{ borderTop: '1px solid #e7e2da', paddingTop: '14px' }}>
                      {isLead ? (
                        <div style={{
                          padding: '9px',
                          textAlign: 'center',
                          borderRadius: '8px',
                          background: '#faf8f5',
                          border: '1px solid #e7e2da',
                          fontSize: '0.8rem',
                          color: '#78716c',
                          fontWeight: '600',
                        }}>
                          Project Owner / Lead
                        </div>
                      ) : isAlreadyMember ? (
                        <div style={{
                          padding: '9px',
                          textAlign: 'center',
                          borderRadius: '8px',
                          background: '#f0fdfa',
                          border: '1px solid #99f6e4',
                          color: '#0f766e',
                          fontWeight: '700',
                          fontSize: '0.825rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                        }}>
                          <Check size={16} />
                          <span>Active Team Member ✓</span>
                        </div>
                      ) : isInvited ? (
                        <div style={{
                          padding: '9px',
                          textAlign: 'center',
                          borderRadius: '8px',
                          background: '#fbf0eb',
                          border: '1px solid #f2cebe',
                          color: '#c25e38',
                          fontWeight: '700',
                          fontSize: '0.825rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                        }}>
                          <Check size={16} />
                          <span>Invitation Delivered ✓</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleInviteCandidate(candidate)}
                          disabled={addingId === candidate.id}
                          className="btn btn-primary"
                          style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '8px',
                            fontSize: '0.825rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                          }}
                        >
                          <UserPlus size={15} />
                          <span>{addingId === candidate.id ? 'Sending Invitation...' : 'Invite to Project'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: COHORT TEAMS (4-PERSON COMPOSITIONS) */}
        {activeTab === 'recommendations' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
              {recommendations.map((team, idx) => (
                <div key={team.id || idx} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
                  {/* Team Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>{team.name}</h3>
                        {team.tag && <span className="badge badge-primary">{team.tag}</span>}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Cohort of {team.members?.length || 0} students
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.8rem', fontWeight: '800', color: team.overallScore >= 80 ? 'var(--success)' : 'var(--primary)' }}>
                        {team.overallScore}%
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '600' }}>COMPATIBILITY</div>
                    </div>
                  </div>

                  {/* Component Sub-scores */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(5, 1fr)',
                    gap: '6px',
                    padding: '10px',
                    backgroundColor: 'var(--bg-subtle)',
                    borderRadius: 'var(--radius-md)',
                    textAlign: 'center',
                    marginBottom: '16px',
                  }}>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Skills (40%)</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--primary)' }}>{team.components?.skillScore}%</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Avail (25%)</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent)' }}>{team.components?.availabilityScore}%</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Interest (15%)</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--success)' }}>{team.components?.interestScore}%</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Role (10%)</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--warning)' }}>{team.components?.roleScore}%</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Load (10%)</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--danger)' }}>{team.components?.workloadScore}%</div>
                    </div>
                  </div>

                  {/* Member Badges */}
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px' }}>PROPOSED MEMBERS</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {team.members?.map(m => (
                        <div key={m.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <UserAvatar user={m} size={24} />
                            <span style={{ fontWeight: '600' }}>{m.name}</span>
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {m.studentProfile?.department || 'Engineering'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Explainable Strengths & Warnings */}
                  <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-light)', paddingTop: '14px', fontSize: '0.8rem' }}>
                    {team.explanations?.reasons?.slice(0, 2).map((r, i) => (
                      <div key={i} style={{ display: 'flex', gap: '6px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        <CheckCircle2 size={14} color="var(--success)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{r}</span>
                      </div>
                    ))}
                    {team.explanations?.improvements?.slice(0, 1).map((imp, i) => (
                      <div key={i} style={{ display: 'flex', gap: '6px', color: 'var(--danger)', marginTop: '4px' }}>
                        <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{imp}</span>
                      </div>
                    ))}
                  </div>

                  {/* Select Team Composition */}
                  <div style={{ marginTop: '16px' }}>
                    <a
                      href={activeTeam ? `/teams/${activeTeam.id}` : `/projects/${projectId}`}
                      className="btn btn-secondary"
                      style={{ width: '100%', fontSize: '0.85rem' }}
                    >
                      <span>Open Workspace</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: WHAT-IF TEAM SIMULATOR */}
        {activeTab === 'simulator' && (
          <WhatIfSimulator project={project} initialCandidates={candidates} />
        )}
      </div>
    </div>
  );
}
