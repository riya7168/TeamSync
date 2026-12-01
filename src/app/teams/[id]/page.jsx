'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import {
  Users,
  CheckSquare,
  BarChart3,
  Scale,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Layers,
  Award,
  AlertCircle,
  Clock,
  UserPlus,
  CheckCircle2,
  X,
  Send,
} from 'lucide-react';
import UserAvatar from '@/components/common/UserAvatar';

export default function TeamOverviewPage({ params }) {
  const unwrappedParams = use(params);
  const teamId = unwrappedParams.id;

  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [joinStatus, setJoinStatus] = useState(null);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinMessage, setJoinMessage] = useState('');
  const [submittingJoin, setSubmittingJoin] = useState(false);
  const [joinSuccessNotice, setJoinSuccessNotice] = useState('');
  const [joinError, setJoinError] = useState('');

  const loadTeamData = async () => {
    try {
      const [teamRes, meRes, joinRes] = await Promise.all([
        fetch(`/api/teams/${teamId}`).then(r => r.json()),
        fetch('/api/auth/me').then(r => r.json()).catch(() => ({})),
        fetch(`/api/teams/${teamId}/join-requests`).then(r => r.json()).catch(() => ({})),
      ]);

      if (teamRes.team) setTeam(teamRes.team);
      if (meRes.authenticated) setCurrentUser(meRes.user);
      if (joinRes && !joinRes.error) setJoinStatus(joinRes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeamData();
  }, [teamId]);

  const handleSendJoinRequest = async (e) => {
    e.preventDefault();
    setSubmittingJoin(true);
    setJoinError('');
    setJoinSuccessNotice('');

    try {
      const res = await fetch(`/api/teams/${teamId}/join-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: joinMessage }),
      });

      const data = await res.json();
      if (!res.ok) {
        setJoinError(data.error || 'Failed to send join request');
        return;
      }

      setJoinSuccessNotice('Your join request has been sent! The team leadership has been notified.');
      setShowJoinModal(false);
      setJoinMessage('');
      await loadTeamData();
    } catch (err) {
      setJoinError(err.message || 'Error submitting join request');
    } finally {
      setSubmittingJoin(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading team collaboration workspace...
      </div>
    );
  }

  if (!team) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2>Team not found</h2>
        <Link href="/projects" className="btn btn-primary" style={{ marginTop: '16px' }}>Browse Projects</Link>
      </div>
    );
  }

  const tasks = team.tasks || [];
  const completedTasks = tasks.filter(t => t.status === 'COMPLETED').length;
  const inReviewTasks = tasks.filter(t => t.status === 'IN_REVIEW').length;
  const members = team.members || [];
  const disputes = team.disputes || [];
  const openDisputes = disputes.filter(d => d.status === 'OPEN' || d.status === 'UNDER_REVIEW').length;

  const isUserMember = currentUser && members.some(m => m.userId === currentUser.id);
  const hasPendingRequest = joinStatus?.existingRequest?.status === 'PENDING';
  const hasRejectedRequest = joinStatus?.existingRequest?.status === 'REJECTED';
  const isTeamFull = members.length >= (team.project?.expectedTeamSize || 5);

  return (
    <div style={{ padding: '40px 0 80px 0' }}>
      <div className="container">
        
        {/* Success Alert if request was just sent */}
        {joinSuccessNotice && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 18px',
            backgroundColor: '#fbf0eb',
            border: '1px solid #f2cebe',
            borderRadius: 'var(--radius-md)',
            color: 'var(--primary)',
            marginBottom: '20px',
            fontSize: '0.9rem',
          }}>
            <CheckCircle2 size={18} />
            <span>{joinSuccessNotice}</span>
          </div>
        )}

        {/* Workspace Breadcrumbs & Header */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            <Link href="/projects">Projects</Link>
            <span>/</span>
            <Link href={`/projects/${team.projectId}`}>{team.project?.title || 'Project'}</Link>
            <span>/</span>
            <span style={{ color: 'var(--primary)', fontWeight: '600' }}>Team Workspace</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Users size={26} color="var(--primary)" />
                <h1 style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                  {team.name}
                </h1>
              </div>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                Active collaboration workspace for {team.project?.title}.
              </p>
            </div>

            {/* Action Bar: Join Request Button or Workspace Navigation */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
              {/* If not a member, show Join Request action */}
              {!isUserMember && (
                <div>
                  {hasPendingRequest ? (
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 18px',
                      borderRadius: '9999px',
                      backgroundColor: '#fbf0eb',
                      border: '1px solid #f2cebe',
                      color: 'var(--primary)',
                      fontWeight: '700',
                      fontSize: '0.875rem',
                    }}>
                      <Clock size={16} />
                      <span>Join Request Pending Approval</span>
                    </div>
                  ) : isTeamFull ? (
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 16px',
                      borderRadius: '9999px',
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-muted)',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                    }}>
                      <span>Team at Full Capacity ({members.length}/{team.project?.expectedTeamSize || 5})</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowJoinModal(true)}
                      className="btn btn-primary"
                      style={{ padding: '10px 20px', borderRadius: '9999px', gap: '8px' }}
                    >
                      <UserPlus size={16} />
                      <span>{hasRejectedRequest ? 'Re-request to Join' : 'Request to Join Team'}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Navigation Tabs */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Link href={`/teams/${team.id}/tasks`} className="btn btn-secondary" style={{ padding: '10px 18px' }}>
                  <CheckSquare size={16} />
                  <span>Tasks ({tasks.length})</span>
                </Link>
                <Link href={`/teams/${team.id}/analytics`} className="btn btn-secondary" style={{ padding: '10px 18px' }}>
                  <BarChart3 size={16} />
                  <span>Analytics</span>
                </Link>
                <Link href={`/teams/${team.id}/feedback`} className="btn btn-secondary" style={{ padding: '10px 18px' }}>
                  <Scale size={16} />
                  <span>Reviews {openDisputes > 0 && `(${openDisputes})`}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Metric Cards Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginBottom: '32px',
        }}>
          <div className="card" style={{ padding: '20px' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Active Members</div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary)', marginTop: '4px' }}>{members.length} Students</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Capacity: {team.project?.expectedTeamSize || 4} Max</div>
          </div>

          <div className="card" style={{ padding: '20px' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Task Completion</div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary)', marginTop: '4px' }}>
              {tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0}%
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{completedTasks} of {tasks.length} tasks closed</div>
          </div>

          <div className="card" style={{ padding: '20px' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Deliverables in Review</div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-primary)', marginTop: '4px' }}>{inReviewTasks}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Requires peer review sign-off</div>
          </div>

          <div className="card" style={{ padding: '20px' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Dispute Status</div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: openDisputes > 0 ? 'var(--warning)' : 'var(--text-primary)', marginTop: '4px' }}>
              {openDisputes} Active
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Evidence mediation channel</div>
          </div>
        </div>

        {/* 2-Column: Team Roster & Recent Contribution Events */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '28px' }}>
          {/* Team Member Roster Card */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Team Member Roster</h3>
              <span className="badge badge-primary">{members.length} Enrolled</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {members.map(m => (
                <div
                  key={m.userId}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    backgroundColor: 'var(--bg-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <UserAvatar user={m.user} size={40} />
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '0.925rem' }}>{m.user?.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {m.user?.studentProfile?.department || 'Student'} • {m.user?.studentProfile?.weeklyAvailabilityHours || 15} hrs/wk
                      </div>
                    </div>
                  </div>

                  <span className="badge badge-primary">
                    {m.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Contribution Activity Stream: Latest Contribution + Full History */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Latest Contribution & History</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Verified work updates, task completions, and deliverables
                </p>
              </div>
              <Award size={18} color="var(--primary)" />
            </div>

            {(!team.contributions || team.contributions.length === 0) ? (
              <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-md)' }}>
                No contributions recorded yet. Assign a task or submit a status update to log contributions!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Featured Latest Contribution */}
                {(() => {
                  const latest = team.latestContribution || team.contributions[0];
                  return (
                    <div
                      style={{
                        padding: '14px 16px',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #fbf0eb 0%, #fffaf7 100%)',
                        border: '1.5px solid #f2cebe',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.7rem', fontWeight: '800', textTransform: 'uppercase', color: '#c25e38', letterSpacing: '0.04em' }}>
                          <Sparkles size={12} />
                          <span>Latest Contribution</span>
                        </span>
                        <span className="badge badge-primary" style={{ fontSize: '0.68rem' }}>
                          +{latest.weight} pts • {latest.timestamp ? new Date(latest.timestamp).toLocaleDateString() : 'Recent'}
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <UserAvatar user={latest.user} name={latest.user?.name || 'Teammate'} size={34} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#1c1917' }}>{latest.title}</div>
                          <div style={{ fontSize: '0.8rem', color: '#44403c', marginTop: '3px', lineHeight: 1.45 }}>
                            {latest.details}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: '#78716c', marginTop: '4px' }}>
                            By <strong>{latest.user?.name || 'Teammate'}</strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Full Contribution History */}
                <div style={{ fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.04em', marginTop: '4px' }}>
                  Contribution History ({team.contributions.length})
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '300px', overflowY: 'auto', paddingRight: '4px' }}>
                  {team.contributions.map((evt, idx) => (
                    <div
                      key={`${evt.id}-${idx}`}
                      style={{
                        padding: '12px',
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '10px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1 }}>
                        <UserAvatar user={evt.user} name={evt.user?.name || 'Teammate'} size={28} />
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '0.85rem' }}>{evt.title}</div>
                          <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                            {evt.details}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                            {evt.user?.name || 'Teammate'} • {evt.timestamp ? new Date(evt.timestamp).toLocaleString() : ''}
                          </div>
                        </div>
                      </div>
                      <span className="badge badge-gray" style={{ fontSize: '0.7rem', whiteSpace: 'nowrap' }}>
                        +{evt.weight} pts
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal: Request to Join Team */}
        {showJoinModal && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(28, 25, 23, 0.45)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}>
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '18px',
              padding: '32px',
              maxWidth: '480px',
              width: '100%',
              border: '1px solid #e7e2da',
              boxShadow: '0 20px 48px rgba(28, 25, 23, 0.2)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <UserPlus size={20} color="var(--primary)" />
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                    Request to Join Team
                  </h3>
                </div>
                <button
                  onClick={() => setShowJoinModal(false)}
                  style={{ color: '#78716c', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  <X size={20} />
                </button>
              </div>

              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '18px' }}>
                Send a request to join <strong>{team.name}</strong> for the capstone project <em>{team.project?.title}</em>. The team leadership will review your profile and skills.
              </p>

              {joinError && (
                <div style={{
                  padding: '10px 14px',
                  backgroundColor: '#fef2f2',
                  color: '#b91c1c',
                  border: '1px solid #fecaca',
                  borderRadius: '8px',
                  fontSize: '0.825rem',
                  marginBottom: '14px',
                }}>
                  {joinError}
                </div>
              )}

              <form onSubmit={handleSendJoinRequest}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.825rem', fontWeight: '700', marginBottom: '6px', color: 'var(--text-primary)' }}>
                    Optional Message to Team Lead
                  </label>
                  <textarea
                    rows={3}
                    value={joinMessage}
                    onChange={(e) => setJoinMessage(e.target.value)}
                    placeholder="Introduce yourself, mention relevant technical skills or weekly schedule availability..."
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #d6cfc5',
                      fontSize: '0.875rem',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setShowJoinModal(false)}
                    className="btn btn-secondary"
                    style={{ padding: '9px 18px', borderRadius: '8px' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingJoin}
                    className="btn btn-primary"
                    style={{ padding: '9px 20px', borderRadius: '8px', gap: '6px' }}
                  >
                    <Send size={15} />
                    <span>{submittingJoin ? 'Sending Request...' : 'Submit Request'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
