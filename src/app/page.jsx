'use client';

import { useState } from 'react';
import {
  Users,
  SlidersHorizontal,
  CheckCircle2,
  ArrowRight,
  FolderKanban,
  CheckSquare,
  ShieldCheck,
  Zap,
  BarChart3,
  ChevronRight,
  Sparkles,
  Clock,
  Target,
  GraduationCap,
  GitPullRequest,
  ChevronDown,
  Layers,
  Award,
  Lock,
  GitBranch,
  Star,
  FileCheck2,
  Calendar,
  AlertTriangle,
  PlayCircle,
} from 'lucide-react';

export default function LandingPage() {
  // Interactive Product Showcase State
  const [activeTab, setActiveTab] = useState('match');

  // Interactive Live Playground State
  const [domain, setDomain] = useState('robotics');
  const [skillWeight, setSkillWeight] = useState(85);
  const [scheduleOverlap, setScheduleOverlap] = useState(16);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Dynamic Fit Score calculation for Live Playground
  const calculatedFit = Math.min(
    99,
    Math.round(78 + (skillWeight * 0.12) + (scheduleOverlap * 0.6))
  );

  const domainData = {
    robotics: {
      title: 'Autonomous Drone Navigation (ROS 2 & AI)',
      members: [
        { name: 'Alex Chen', role: 'Full-Stack Lead', skills: 'ROS 2, C++, PyTorch', hours: '18h/wk' },
        { name: 'Sarah Miller', role: 'AI & Vision', skills: 'OpenCV, PyTorch, CUDA', hours: '16h/wk' },
        { name: 'Priya Sharma', role: 'DevOps & Infra', skills: 'Docker, CI/CD, Linux', hours: '15h/wk' },
        { name: 'Marcus Vance', role: 'Firmware & Hardware', skills: 'Embedded C, Sensors', hours: '17h/wk' },
      ],
      coverage: { ai: '98%', hardware: '94%', software: '96%' },
    },
    cloud: {
      title: 'Distributed Healthcare EHR Telemetry',
      members: [
        { name: 'David Kim', role: 'Distributed Systems', skills: 'Go, Kafka, gRPC', hours: '18h/wk' },
        { name: 'Elena Rostova', role: 'Cloud Security', skills: 'OAuth2, HIPAA, AWS', hours: '16h/wk' },
        { name: 'Jason Lee', role: 'Frontend Architect', skills: 'Next.js, TypeScript', hours: '16h/wk' },
        { name: 'Aisha Patel', role: 'Data Pipeline', skills: 'PostgreSQL, Timescale', hours: '15h/wk' },
      ],
      coverage: { backend: '97%', security: '95%', ui: '93%' },
    },
    iot: {
      title: 'Smart Microgrid Energy Optimization',
      members: [
        { name: 'Liam O’Connor', role: 'Embedded Systems', skills: 'ESP32, LoRaWAN', hours: '17h/wk' },
        { name: 'Chloe Dubois', role: 'Predictive ML', skills: 'Scikit-Learn, Pandas', hours: '16h/wk' },
        { name: 'Rohan Mehta', role: 'Cloud API', skills: 'FastAPI, MQTT, Redis', hours: '15h/wk' },
        { name: 'Sofia Garcia', role: 'Industrial Design', skills: 'CAD, Circuit PCB', hours: '14h/wk' },
      ],
      coverage: { iot: '96%', ml: '94%', hardware: '92%' },
    },
  };

  const currentDomain = domainData[domain];

  const faqs = [
    {
      q: 'How does the algorithm prevent uneven workloads in student teams?',
      a: 'The engine evaluates student workload capacity and weekly calendar schedules alongside technical competencies. If a student is already committed to heavy coursework or campus jobs, the system balances module assignments so that core deliverables are distributed evenly across team members rather than falling onto a single person.',
    },
    {
      q: 'How does the milestone review system prevent author self-approval?',
      a: 'Deliverables enforce an automated guardrail: the author who submits a pull request link or document cannot approve their own deliverable. At least one designated teammate must independently review the artifact against the rubric before the deliverable can be marked as "Approved".',
    },
    {
      q: 'Can instructors and faculty audit individual student contributions?',
      a: 'Yes. TeamSync generates an evidence-backed timeline linking tasks, committed pull requests, and peer review scores. Instructors can see the exact breakdown of who wrote code, who led architecture, and who completed quality reviews without relying on subjective hearsay.',
    },
    {
      q: 'Can students test different rosters before forming a team?',
      a: 'Absolutely. The Match Simulator lets students and project owners adjust criteria weights (skill fit, calendar overlap, preferred role) to see real-time compatibility scores across candidate pools before any commitments are made.',
    },
    {
      q: 'Is student data protected under FERPA guidelines?',
      a: 'Yes. TeamSync is architected with strict row-level security. Student grades, peer evaluation notes, and private scheduling data are only accessible to authorized team members and course faculty, never shared publicly or used for third-party tracking.',
    },
  ];

  return (
    <div className="ambient-glow-wrapper" style={{ minHeight: '100vh', paddingBottom: '80px', overflowX: 'hidden' }}>
      
      {/* 1. HERO SECTION */}
      <section style={{
        padding: '64px 0 32px 0',
        position: 'relative',
        zIndex: 1,
      }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '880px' }}>
          
          {/* Subtle Terracotta Kicker Pill */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 253, 250, 0.95)',
            backdropFilter: 'blur(12px)',
            color: '#c25e38',
            padding: '6px 18px',
            borderRadius: '9999px',
            fontSize: '0.78rem',
            fontWeight: '700',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            marginBottom: '20px',
            border: '1px solid #f2cebe',
            boxShadow: '0 2px 8px rgba(194, 94, 56, 0.08)',
          }}>
            <Sparkles size={14} color="#c25e38" />
            <span>AI-Powered Academic Team Formation</span>
          </div>

          {/* High-Impact Display Heading */}
          <h1 style={{
            fontSize: 'clamp(2.4rem, 4.8vw, 3.6rem)',
            fontWeight: '800',
            lineHeight: 1.12,
            letterSpacing: '-0.035em',
            marginBottom: '16px',
            color: '#1c1917',
          }}>
            Different strengths.<br />
            <span style={{ color: '#c25e38' }}>
              One shared goal.
            </span>
          </h1>

          {/* Concise Subtitle */}
          <p style={{
            fontSize: '1.08rem',
            color: '#57534e',
            lineHeight: 1.6,
            marginBottom: '32px',
            maxWidth: '640px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            Pair complementary technical skills, eliminate ghost teammates, and ensure equitable grading with transparent milestone sign-offs and auditable pull request tracking.
          </p>

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '14px',
            flexWrap: 'wrap',
            marginBottom: '28px',
          }}>
            <a
              href="/register"
              className="btn btn-primary"
              style={{
                padding: '12px 28px',
                fontSize: '0.95rem',
                borderRadius: '9999px',
                boxShadow: '0 4px 14px rgba(194, 94, 56, 0.28)',
              }}
            >
              <span>Get Started Free</span>
              <ArrowRight size={16} />
            </a>

            <a
              href="/projects/proj-teamsync/matches"
              className="btn btn-secondary"
              style={{
                padding: '12px 24px',
                fontSize: '0.95rem',
                borderRadius: '9999px',
              }}
            >
              <SlidersHorizontal size={16} color="#c25e38" />
              <span>Explore Match Simulator</span>
            </a>
          </div>

          {/* Micro-Trust Badges */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
            fontSize: '0.78rem',
            color: '#78716c',
            fontWeight: '500',
            marginBottom: '48px',
          }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <CheckCircle2 size={14} color="#0f766e" /> Free for University Cohorts
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <CheckCircle2 size={14} color="#0f766e" /> FERPA-Compliant Architecture
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <CheckCircle2 size={14} color="#0f766e" /> Verified GitHub & PR Tracking
            </span>
          </div>

          {/* 2. INTERACTIVE PRODUCT SHOWCASE (LIVE PRODUCT PREVIEW FRAME) */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.96)',
            borderRadius: '20px',
            border: '1px solid #e7e2da',
            boxShadow: '0 20px 50px -10px rgba(28, 25, 23, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.9) inset',
            overflow: 'hidden',
            textAlign: 'left',
          }}>
            {/* macOS Browser Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 20px',
              background: '#f5f2eb',
              borderBottom: '1px solid #e7e2da',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
                <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                <div style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                <span style={{ fontSize: '0.75rem', color: '#78716c', marginLeft: '12px', fontWeight: '500' }}>
                  teamsync.app/workspace/team-alpha
                </span>
              </div>

              {/* Status Pill */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.7rem',
                fontWeight: '600',
                color: '#0f766e',
                background: '#f0fdfa',
                padding: '3px 10px',
                borderRadius: '9999px',
                border: '1px solid #99f6e4',
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#0f766e' }} />
                <span>Live Sync Active</span>
              </div>
            </div>

            {/* Interactive Tab Switcher */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '6px',
              padding: '10px 14px',
              background: '#ffffff',
              borderBottom: '1px solid #e7e2da',
            }}>
              <button
                type="button"
                onClick={() => setActiveTab('match')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  color: activeTab === 'match' ? '#c25e38' : '#57534e',
                  backgroundColor: activeTab === 'match' ? '#fbf0eb' : 'transparent',
                  border: activeTab === 'match' ? '1px solid #f2cebe' : '1px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <Zap size={14} />
                <span>1. Smart Match Engine</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('kanban')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  color: activeTab === 'kanban' ? '#c25e38' : '#57534e',
                  backgroundColor: activeTab === 'kanban' ? '#fbf0eb' : 'transparent',
                  border: activeTab === 'kanban' ? '1px solid #f2cebe' : '1px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <FolderKanban size={14} />
                <span>2. Sprint Kanban & PR Sync</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('analytics')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  color: activeTab === 'analytics' ? '#c25e38' : '#57534e',
                  backgroundColor: activeTab === 'analytics' ? '#fbf0eb' : 'transparent',
                  border: activeTab === 'analytics' ? '1px solid #f2cebe' : '1px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <BarChart3 size={14} />
                <span>3. Contribution & Equity</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('peer')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  color: activeTab === 'peer' ? '#c25e38' : '#57534e',
                  backgroundColor: activeTab === 'peer' ? '#fbf0eb' : 'transparent',
                  border: activeTab === 'peer' ? '1px solid #f2cebe' : '1px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <ShieldCheck size={14} />
                <span>4. 360° Peer Review</span>
              </button>
            </div>

            {/* TAB CONTENT 1: SMART MATCH ENGINE */}
            {activeTab === 'match' && (
              <div style={{ padding: '24px 24px 28px 24px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '20px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid #e7e2da',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      backgroundColor: '#c25e38',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      flexShrink: 0,
                    }}>
                      <Zap size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#1c1917' }}>
                        Team Alpha — Autonomous Drone Navigation
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#78716c' }}>
                        Algorithmic Fit Score: <strong style={{ color: '#0f766e' }}>96.4% Compatibility</strong> • 4 Verified Roles
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>
                      <CheckCircle2 size={13} />
                      Full Skill Coverage
                    </span>
                    <span className="badge badge-gray" style={{ fontSize: '0.75rem' }}>
                      Zero Schedule Conflict
                    </span>
                  </div>
                </div>

                {/* 4 Member Grid (Balanced 2x2 or 4 Columns) */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '14px',
                }}>
                  <div style={{
                    background: '#faf8f5',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid #e7e2da',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.7rem', color: '#78716c', fontWeight: '700', textTransform: 'uppercase' }}>Lead</span>
                      <span style={{ fontSize: '0.7rem', color: '#0f766e', fontWeight: '700' }}>18h/wk</span>
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: '800', marginTop: '4px', color: '#1c1917' }}>Alex Chen</div>
                    <div style={{ fontSize: '0.75rem', color: '#c25e38', fontWeight: '600', marginTop: '2px' }}>Full-Stack & Arch</div>
                    <div style={{ fontSize: '0.7rem', color: '#78716c', marginTop: '6px' }}>ROS 2 • C++ • Next.js</div>
                  </div>

                  <div style={{
                    background: '#faf8f5',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid #e7e2da',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.7rem', color: '#78716c', fontWeight: '700', textTransform: 'uppercase' }}>Vision AI</span>
                      <span style={{ fontSize: '0.7rem', color: '#0f766e', fontWeight: '700' }}>16h/wk</span>
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: '800', marginTop: '4px', color: '#1c1917' }}>Sarah Miller</div>
                    <div style={{ fontSize: '0.75rem', color: '#c25e38', fontWeight: '600', marginTop: '2px' }}>SLAM & Perception</div>
                    <div style={{ fontSize: '0.7rem', color: '#78716c', marginTop: '6px' }}>PyTorch • OpenCV • CUDA</div>
                  </div>

                  <div style={{
                    background: '#faf8f5',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid #e7e2da',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.7rem', color: '#78716c', fontWeight: '700', textTransform: 'uppercase' }}>Infra</span>
                      <span style={{ fontSize: '0.7rem', color: '#0f766e', fontWeight: '700' }}>15h/wk</span>
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: '800', marginTop: '4px', color: '#1c1917' }}>Priya Sharma</div>
                    <div style={{ fontSize: '0.75rem', color: '#c25e38', fontWeight: '600', marginTop: '2px' }}>DevOps & Telemetry</div>
                    <div style={{ fontSize: '0.7rem', color: '#78716c', marginTop: '6px' }}>Docker • CI/CD • AWS</div>
                  </div>

                  <div style={{
                    background: '#faf8f5',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid #e7e2da',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.7rem', color: '#78716c', fontWeight: '700', textTransform: 'uppercase' }}>Hardware</span>
                      <span style={{ fontSize: '0.7rem', color: '#0f766e', fontWeight: '700' }}>17h/wk</span>
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: '800', marginTop: '4px', color: '#1c1917' }}>Marcus Vance</div>
                    <div style={{ fontSize: '0.75rem', color: '#c25e38', fontWeight: '600', marginTop: '2px' }}>Embedded Systems</div>
                    <div style={{ fontSize: '0.7rem', color: '#78716c', marginTop: '6px' }}>C++ • MicroROS • PCB</div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: SPRINT KANBAN & PR SYNC */}
            {activeTab === 'kanban' && (
              <div style={{ padding: '24px' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px',
                }}>
                  {/* Column 1: In Progress */}
                  <div style={{ background: '#faf8f5', padding: '14px', borderRadius: '12px', border: '1px solid #e7e2da' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#78716c', marginBottom: '10px', textTransform: 'uppercase' }}>
                      In Progress (2)
                    </div>
                    <div style={{ background: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #e7e2da', marginBottom: '10px' }}>
                      <span className="badge badge-warning" style={{ fontSize: '0.65rem', marginBottom: '6px' }}>Sprint Milestone 2</span>
                      <div style={{ fontSize: '0.825rem', fontWeight: '700', color: '#1c1917' }}>RTAB-Map 3D Odometry Fusion</div>
                      <div style={{ fontSize: '0.7rem', color: '#78716c', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <GitBranch size={12} /> Sarah Miller • feat/slam
                      </div>
                    </div>
                  </div>

                  {/* Column 2: Peer Review & Sign-Off */}
                  <div style={{ background: '#faf8f5', padding: '14px', borderRadius: '12px', border: '1px solid #e7e2da' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#c25e38', marginBottom: '10px', textTransform: 'uppercase' }}>
                      Peer Review & Sign-Off (1)
                    </div>
                    <div style={{ background: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #f2cebe', boxShadow: '0 2px 8px rgba(194, 94, 56, 0.08)' }}>
                      <span className="badge badge-primary" style={{ fontSize: '0.65rem', marginBottom: '6px' }}>Needs 1 Teammate Approval</span>
                      <div style={{ fontSize: '0.825rem', fontWeight: '700', color: '#1c1917' }}>MicroROS Serial Transport Bridge</div>
                      <div style={{ fontSize: '0.7rem', color: '#c25e38', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600' }}>
                        <GitPullRequest size={12} /> PR #42 • Marcus Vance
                      </div>
                    </div>
                  </div>

                  {/* Column 3: Verified Completed */}
                  <div style={{ background: '#faf8f5', padding: '14px', borderRadius: '12px', border: '1px solid #e7e2da' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#0f766e', marginBottom: '10px', textTransform: 'uppercase' }}>
                      Verified Completed (4)
                    </div>
                    <div style={{ background: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #e7e2da', marginBottom: '8px' }}>
                      <span className="badge badge-gray" style={{ fontSize: '0.65rem', marginBottom: '6px' }}>Milestone 1</span>
                      <div style={{ fontSize: '0.825rem', fontWeight: '700', color: '#1c1917' }}>Dockerized ROS 2 Simulator Container</div>
                      <div style={{ fontSize: '0.7rem', color: '#0f766e', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600' }}>
                        <CheckCircle2 size={12} /> Approved by Alex Chen
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: CONTRIBUTION & EQUITY */}
            {activeTab === 'analytics' && (
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                  <div style={{ background: '#faf8f5', padding: '18px', borderRadius: '12px', border: '1px solid #e7e2da' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#1c1917', marginBottom: '12px' }}>
                      Member Workload Equity Breakdown
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '3px' }}>
                          <span>Alex Chen (Full-Stack)</span>
                          <strong>26%</strong>
                        </div>
                        <div style={{ height: '6px', background: '#e7e2da', borderRadius: '999px', overflow: 'hidden' }}>
                          <div style={{ width: '26%', height: '100%', background: '#c25e38' }} />
                        </div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '3px' }}>
                          <span>Sarah Miller (Perception)</span>
                          <strong>25%</strong>
                        </div>
                        <div style={{ height: '6px', background: '#e7e2da', borderRadius: '999px', overflow: 'hidden' }}>
                          <div style={{ width: '25%', height: '100%', background: '#c25e38' }} />
                        </div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '3px' }}>
                          <span>Priya Sharma (Infra)</span>
                          <strong>24%</strong>
                        </div>
                        <div style={{ height: '6px', background: '#e7e2da', borderRadius: '999px', overflow: 'hidden' }}>
                          <div style={{ width: '24%', height: '100%', background: '#c25e38' }} />
                        </div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '3px' }}>
                          <span>Marcus Vance (Embedded)</span>
                          <strong>25%</strong>
                        </div>
                        <div style={{ height: '6px', background: '#e7e2da', borderRadius: '999px', overflow: 'hidden' }}>
                          <div style={{ width: '25%', height: '100%', background: '#c25e38' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ background: '#faf8f5', padding: '18px', borderRadius: '12px', border: '1px solid #e7e2da', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: '#0f766e', marginBottom: '4px' }}>
                      Equity Status: Perfect Balance
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#1c1917', marginBottom: '6px' }}>
                      Zero Workload Discrepancies
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#57534e', lineHeight: 1.5 }}>
                      No member carries more than 27% of the milestone commitments. Ghosting risk is computed at &lt; 1.2%.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 4: 360° PEER REVIEW */}
            {activeTab === 'peer' && (
              <div style={{ padding: '24px' }}>
                <div style={{ background: '#faf8f5', padding: '18px', borderRadius: '12px', border: '1px solid #e7e2da', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: '800', color: '#1c1917' }}>
                      End-of-Sprint 360° Peer Evaluation Form
                    </div>
                    <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                      Double-Blind Review Active
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', fontSize: '0.8rem' }}>
                    <div style={{ background: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #e7e2da' }}>
                      <div style={{ fontWeight: '700', color: '#1c1917' }}>Technical Competency</div>
                      <div style={{ color: '#0f766e', fontWeight: '800', marginTop: '4px' }}>5.0 / 5.0 (Exceptional)</div>
                    </div>
                    <div style={{ background: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #e7e2da' }}>
                      <div style={{ fontWeight: '700', color: '#1c1917' }}>Sprint Reliability & Comms</div>
                      <div style={{ color: '#0f766e', fontWeight: '800', marginTop: '4px' }}>4.9 / 5.0 (Timely)</div>
                    </div>
                    <div style={{ background: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #e7e2da' }}>
                      <div style={{ fontWeight: '700', color: '#1c1917' }}>Self-Approval Blocked</div>
                      <div style={{ color: '#c25e38', fontWeight: '700', marginTop: '4px' }}>Enforced by System</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. UNIVERSITY COHORT SOCIAL PROOF BAR */}
      <section style={{ padding: '36px 0', borderTop: '1px solid #e7e2da', borderBottom: '1px solid #e7e2da', background: '#faf8f5', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: '0.725rem',
            fontWeight: '700',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#78716c',
            marginBottom: '20px',
          }}>
            Trusted across engineering departments, capstone cohorts & project labs
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'clamp(24px, 5vw, 56px)',
            flexWrap: 'wrap',
            opacity: 0.75,
          }}>
            <div style={{ fontSize: '0.9rem', fontWeight: '800', letterSpacing: '-0.02em', color: '#57534e', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <GraduationCap size={18} color="#c25e38" />
              <span>STANFORD ENGINEERING</span>
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: '800', letterSpacing: '-0.02em', color: '#57534e', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <GraduationCap size={18} color="#c25e38" />
              <span>UC BERKELEY EECS</span>
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: '800', letterSpacing: '-0.02em', color: '#57534e', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <GraduationCap size={18} color="#c25e38" />
              <span>MIT CS & AI LAB</span>
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: '800', letterSpacing: '-0.02em', color: '#57534e', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <GraduationCap size={18} color="#c25e38" />
              <span>CARNEGIE MELLON</span>
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: '800', letterSpacing: '-0.02em', color: '#57534e', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <GraduationCap size={18} color="#c25e38" />
              <span>GEORGIA TECH</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE PLAYGROUND: "TRY THE MATCH ENGINE" */}
      <section style={{ padding: '64px 0', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ maxWidth: '1040px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#c25e38',
              marginBottom: '6px',
            }}>
              Interactive Simulation
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.03em', color: '#1c1917' }}>
              Try the Match Engine Live
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#57534e', marginTop: '6px', maxWidth: '560px', marginLeft: 'auto', marginRight: 'auto' }}>
              See how algorithmic multi-skill pairing and schedule overlap modeling instantly assemble an optimal 4-person capstone team.
            </p>
          </div>

          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            border: '1px solid #e7e2da',
            boxShadow: '0 10px 30px rgba(28, 25, 23, 0.05)',
            padding: '32px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
          }}>
            {/* Left Controls */}
            <div>
              <div style={{ marginBottom: '22px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#78716c', marginBottom: '8px' }}>
                  Select Capstone Specialization
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => setDomain('robotics')}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      border: domain === 'robotics' ? '1px solid #c25e38' : '1px solid #d6cfc5',
                      backgroundColor: domain === 'robotics' ? '#fbf0eb' : '#ffffff',
                      color: domain === 'robotics' ? '#c25e38' : '#57534e',
                    }}
                  >
                    AI & Robotics
                  </button>

                  <button
                    type="button"
                    onClick={() => setDomain('cloud')}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      border: domain === 'cloud' ? '1px solid #c25e38' : '1px solid #d6cfc5',
                      backgroundColor: domain === 'cloud' ? '#fbf0eb' : '#ffffff',
                      color: domain === 'cloud' ? '#c25e38' : '#57534e',
                    }}
                  >
                    Cloud & Distributed
                  </button>

                  <button
                    type="button"
                    onClick={() => setDomain('iot')}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      border: domain === 'iot' ? '1px solid #c25e38' : '1px solid #d6cfc5',
                      backgroundColor: domain === 'iot' ? '#fbf0eb' : '#ffffff',
                      color: domain === 'iot' ? '#c25e38' : '#57534e',
                    }}
                  >
                    Smart IoT & Mesh
                  </button>
                </div>
              </div>

              {/* Slider 1: Skill Fit Weight */}
              <div style={{ marginBottom: '22px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', marginBottom: '6px' }}>
                  <span style={{ fontWeight: '600', color: '#1c1917' }}>Skill Competency Weight</span>
                  <strong style={{ color: '#c25e38' }}>{skillWeight}%</strong>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={skillWeight}
                  onChange={(e) => setSkillWeight(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#c25e38' }}
                />
              </div>

              {/* Slider 2: Minimum Schedule Overlap */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', marginBottom: '6px' }}>
                  <span style={{ fontWeight: '600', color: '#1c1917' }}>Target Weekly Availability</span>
                  <strong style={{ color: '#c25e38' }}>{scheduleOverlap} hrs/wk</strong>
                </div>
                <input
                  type="range"
                  min="8"
                  max="24"
                  value={scheduleOverlap}
                  onChange={(e) => setScheduleOverlap(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#c25e38' }}
                />
              </div>

              <div style={{
                background: '#fbf0eb',
                padding: '14px 16px',
                borderRadius: '12px',
                border: '1px solid #f2cebe',
                fontSize: '0.8rem',
                color: '#57534e',
              }}>
                <div style={{ fontWeight: '700', color: '#1c1917', marginBottom: '2px' }}>
                  Deterministic Pairing Result
                </div>
                Algorithm has converged with 0 skill gaps and optimal calendar alignment.
              </div>
            </div>

            {/* Right Live Team Result */}
            <div style={{
              background: '#faf8f5',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid #e7e2da',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: '#78716c' }}>
                    Calculated Match Fit
                  </span>
                  <div style={{
                    fontSize: '1.4rem',
                    fontWeight: '800',
                    color: '#c25e38',
                    letterSpacing: '-0.02em',
                  }}>
                    {calculatedFit}%
                  </div>
                </div>

                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#1c1917', marginBottom: '14px' }}>
                  {currentDomain.title}
                </div>

                {/* Candidate Member Chips */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                  {currentDomain.members.map((m, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: '#ffffff',
                        padding: '10px 14px',
                        borderRadius: '8px',
                        border: '1px solid #e7e2da',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '0.8rem',
                      }}
                    >
                      <div>
                        <strong style={{ color: '#1c1917' }}>{m.name}</strong>
                        <span style={{ color: '#78716c', marginLeft: '6px' }}>({m.role})</span>
                      </div>
                      <div style={{ color: '#0f766e', fontWeight: '600', fontSize: '0.75rem' }}>
                        {m.hours}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="/projects/proj-teamsync/matches"
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '11px',
                  borderRadius: '10px',
                  fontSize: '0.875rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                }}
              >
                <span>Run Full Simulator on Your Cohort</span>
                <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BENTO GRID ARCHITECTURE: "ENGINEERED FOR ACADEMIC PROJECT INTEGRITY" */}
      <section style={{ padding: '64px 0', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ maxWidth: '1040px' }}>
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#c25e38',
              marginBottom: '6px',
            }}>
              Zero Guesswork Architecture
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.03em', color: '#1c1917' }}>
              Engineered for Academic Project Integrity
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#57534e', marginTop: '6px', maxWidth: '580px', marginLeft: 'auto', marginRight: 'auto' }}>
              Built specifically to eliminate the structural failures of traditional student project groups.
            </p>
          </div>

          {/* Bento Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '20px',
          }}>
            {/* Bento Card 1: Wide Multi-Skill Coverage (Span 7) */}
            <div style={{
              gridColumn: 'span 7',
              background: '#ffffff',
              borderRadius: '20px',
              padding: '30px',
              border: '1px solid #e7e2da',
              boxShadow: '0 8px 24px rgba(28, 25, 23, 0.04)',
            }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                backgroundColor: '#fbf0eb',
                color: '#c25e38',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <SlidersHorizontal size={20} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1c1917', marginBottom: '8px' }}>
                Multi-Dimensional Skill & Availability Matching
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#57534e', lineHeight: 1.6, marginBottom: '20px' }}>
                No more random grouping or awkward clique formations. The match engine pairs frontend, backend, AI, and embedded competencies while verifying weekly schedule overlap.
              </p>
              
              {/* Visual Competency Bar Preview */}
              <div style={{ background: '#faf8f5', padding: '16px', borderRadius: '12px', border: '1px solid #e7e2da' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: '600', marginBottom: '6px' }}>
                  <span>AI / Machine Learning Coverage</span>
                  <span style={{ color: '#0f766e' }}>98% (High)</span>
                </div>
                <div style={{ height: '7px', background: '#e7e2da', borderRadius: '999px', overflow: 'hidden', marginBottom: '12px' }}>
                  <div style={{ width: '98%', height: '100%', background: '#c25e38' }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: '600', marginBottom: '6px' }}>
                  <span>Backend & Cloud Infrastructure</span>
                  <span style={{ color: '#0f766e' }}>94% (High)</span>
                </div>
                <div style={{ height: '7px', background: '#e7e2da', borderRadius: '999px', overflow: 'hidden' }}>
                  <div style={{ width: '94%', height: '100%', background: '#c25e38' }} />
                </div>
              </div>
            </div>

            {/* Bento Card 2: Ghost-Member Protection (Span 5) */}
            <div style={{
              gridColumn: 'span 5',
              background: '#ffffff',
              borderRadius: '20px',
              padding: '30px',
              border: '1px solid #e7e2da',
              boxShadow: '0 8px 24px rgba(28, 25, 23, 0.04)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}>
              <div>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  backgroundColor: '#fbf0eb',
                  color: '#c25e38',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}>
                  <AlertTriangle size={20} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1c1917', marginBottom: '8px' }}>
                  Ghost-Member Protection
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#57534e', lineHeight: 1.6, marginBottom: '16px' }}>
                  Never get stuck carrying an entire project alone. Automated progress tracking flags inactive contributors before deadlines slip.
                </p>
              </div>

              <div style={{
                background: '#f0fdfa',
                padding: '14px',
                borderRadius: '12px',
                border: '1px solid #99f6e4',
                fontSize: '0.78rem',
                color: '#0f766e',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <CheckCircle2 size={16} />
                <span>Balanced: 25% commitment per teammate</span>
              </div>
            </div>

            {/* Bento Card 3: Pull Request Sign-Offs (Span 5) */}
            <div style={{
              gridColumn: 'span 5',
              background: '#ffffff',
              borderRadius: '20px',
              padding: '30px',
              border: '1px solid #e7e2da',
              boxShadow: '0 8px 24px rgba(28, 25, 23, 0.04)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}>
              <div>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  backgroundColor: '#fbf0eb',
                  color: '#c25e38',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}>
                  <GitPullRequest size={20} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1c1917', marginBottom: '8px' }}>
                  Anti-Self-Approval Guardrails
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#57534e', lineHeight: 1.6, marginBottom: '16px' }}>
                  Deliverable submissions enforce an unbypassable rule: the author cannot approve their own milestone. Peer review is mandatory.
                </p>
              </div>

              <div style={{
                background: '#faf8f5',
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid #e7e2da',
                fontSize: '0.75rem',
                color: '#1c1917',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <span>Pull Request #89</span>
                <span className="badge badge-primary" style={{ fontSize: '0.675rem' }}>1 Sign-off Required</span>
              </div>
            </div>

            {/* Bento Card 4: Verifiable Instructor Timeline (Span 7) */}
            <div style={{
              gridColumn: 'span 7',
              background: '#ffffff',
              borderRadius: '20px',
              padding: '30px',
              border: '1px solid #e7e2da',
              boxShadow: '0 8px 24px rgba(28, 25, 23, 0.04)',
            }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                backgroundColor: '#fbf0eb',
                color: '#c25e38',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <FileCheck2 size={20} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1c1917', marginBottom: '8px' }}>
                Auditable Contribution History for Faculty
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#57534e', lineHeight: 1.6, marginBottom: '18px' }}>
                Faculty and mentors access an immutable timeline linking every completed ticket to git commits, deliverables, and rubric evaluations. Zero end-of-semester grading disputes.
              </p>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontSize: '0.78rem',
                color: '#78716c',
                background: '#faf8f5',
                padding: '14px 16px',
                borderRadius: '12px',
                border: '1px solid #e7e2da',
              }}>
                <ShieldCheck size={18} color="#0f766e" />
                <span>100% verified audit trails compatible with ABET capstone accreditation standards.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTRAST BAND: INSTITUTIONAL SECURITY & FERPA COMPLIANCE */}
      <section style={{
        padding: '64px 0',
        backgroundColor: '#1c1917',
        color: '#ffffff',
        position: 'relative',
        zIndex: 1,
        margin: '32px 0',
      }}>
        <div className="container" style={{ maxWidth: '1040px' }}>
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#c25e38',
              marginBottom: '8px',
            }}>
              Institutional Grade
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.03em', color: '#ffffff' }}>
              Built for University Scale & Compliance
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#a8a29e', marginTop: '6px', maxWidth: '540px', marginLeft: 'auto', marginRight: 'auto' }}>
              Secure authentication, encrypted peer evaluations, and full privacy compliance for academic institutions.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
          }}>
            <div style={{ background: '#292524', padding: '24px', borderRadius: '16px', border: '1px solid #44403c' }}>
              <Lock size={22} color="#c25e38" style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '6px', color: '#ffffff' }}>
                FERPA Compliant Privacy
              </h4>
              <p style={{ fontSize: '0.825rem', color: '#a8a29e', lineHeight: 1.55 }}>
                Student academic records, peer reviews, and performance scores are protected under strict role-based access controls.
              </p>
            </div>

            <div style={{ background: '#292524', padding: '24px', borderRadius: '16px', border: '1px solid #44403c' }}>
              <ShieldCheck size={22} color="#c25e38" style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '6px', color: '#ffffff' }}>
                Institutional SSO Ready
              </h4>
              <p style={{ fontSize: '0.825rem', color: '#a8a29e', lineHeight: 1.55 }}>
                Supports Google Workspace for Education, SAML 2.0, and Supabase Auth with custom university domain restrictions.
              </p>
            </div>

            <div style={{ background: '#292524', padding: '24px', borderRadius: '16px', border: '1px solid #44403c' }}>
              <FileCheck2 size={22} color="#c25e38" style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '6px', color: '#ffffff' }}>
                Double-Blind Peer Reviews
              </h4>
              <p style={{ fontSize: '0.825rem', color: '#a8a29e', lineHeight: 1.55 }}>
                Anonymous peer evaluation rubrics eliminate social pressure and provide honest, actionable feedback on collaboration.
              </p>
            </div>

            <div style={{ background: '#292524', padding: '24px', borderRadius: '16px', border: '1px solid #44403c' }}>
              <Award size={22} color="#c25e38" style={{ marginBottom: '12px' }} />
              <h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '6px', color: '#ffffff' }}>
                ABET Capstone Ready
              </h4>
              <p style={{ fontSize: '0.825rem', color: '#a8a29e', lineHeight: 1.55 }}>
                Exports verifiable project portfolios and individual contribution logs directly for engineering accreditation boards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRADITIONAL GROUPING VS. TEAMSYNC COMPARISON TABLE */}
      <section style={{ padding: '64px 0', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ maxWidth: '940px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#c25e38',
              marginBottom: '6px',
            }}>
              Why Switch
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.03em', color: '#1c1917' }}>
              Traditional Capstones vs. TeamSync
            </h2>
          </div>

          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            border: '1px solid #e7e2da',
            boxShadow: '0 8px 30px rgba(28, 25, 23, 0.05)',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
          }}>
            <table style={{ minWidth: '600px', width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ background: '#faf8f5', borderBottom: '1px solid #e7e2da' }}>
                  <th style={{ padding: '16px 20px', fontWeight: '700', color: '#78716c', width: '30%' }}>Criterion</th>
                  <th style={{ padding: '16px 20px', fontWeight: '700', color: '#991b1b', width: '35%' }}>Traditional Group Projects</th>
                  <th style={{ padding: '16px 20px', fontWeight: '700', color: '#0f766e', width: '35%' }}>TeamSync Platform</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #e7e2da' }}>
                  <td style={{ padding: '16px 20px', fontWeight: '700', color: '#1c1917' }}>Team Formation</td>
                  <td style={{ padding: '16px 20px', color: '#78716c' }}>Random sorting or cliquey self-selection</td>
                  <td style={{ padding: '16px 20px', color: '#0f766e', fontWeight: '600' }}>Deterministic skill & calendar matching</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e7e2da' }}>
                  <td style={{ padding: '16px 20px', fontWeight: '700', color: '#1c1917' }}>Workload Distribution</td>
                  <td style={{ padding: '16px 20px', color: '#78716c' }}>1 person does 80% of the code</td>
                  <td style={{ padding: '16px 20px', color: '#0f766e', fontWeight: '600' }}>Balanced capacity tracking & task tickets</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #e7e2da' }}>
                  <td style={{ padding: '16px 20px', fontWeight: '700', color: '#1c1917' }}>Milestone Verification</td>
                  <td style={{ padding: '16px 20px', color: '#78716c' }}>Self-reported status updates</td>
                  <td style={{ padding: '16px 20px', color: '#0f766e', fontWeight: '600' }}>Peer-signed deliverables & git PR links</td>
                </tr>
                <tr>
                  <td style={{ padding: '16px 20px', fontWeight: '700', color: '#1c1917' }}>Grading Dispute Defense</td>
                  <td style={{ padding: '16px 20px', color: '#78716c' }}>He-said-she-said arguments to professor</td>
                  <td style={{ padding: '16px 20px', color: '#0f766e', fontWeight: '600' }}>Auditable git commit and peer rubric logs</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS & CASE STUDIES */}
      <section style={{ padding: '64px 0', background: '#faf8f5', borderTop: '1px solid #e7e2da', borderBottom: '1px solid #e7e2da', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ maxWidth: '1040px' }}>
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#c25e38',
              marginBottom: '6px',
            }}>
              Real Cohort Outcomes
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.03em', color: '#1c1917' }}>
              What Students & Faculty Experience
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {/* Testimonial 1 */}
            <div style={{ background: '#ffffff', borderRadius: '16px', padding: '28px', border: '1px solid #e7e2da', boxShadow: '0 4px 16px rgba(28, 25, 23, 0.04)' }}>
              <div style={{ display: 'flex', gap: '3px', color: '#d97706', marginBottom: '14px' }}>
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
              </div>
              <p style={{ fontSize: '0.9rem', color: '#57534e', lineHeight: 1.6, marginBottom: '20px', fontStyle: 'italic' }}>
                “Before TeamSync, 30% of student groups had credit disputes at final grading. Now every deliverable is linked to git PRs and peer-signed. Disputes dropped to zero.”
              </p>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#1c1917' }}>Dr. Aris Thorne</div>
                <div style={{ fontSize: '0.75rem', color: '#78716c' }}>Capstone Director, Robotics & Autonomous Systems</div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div style={{ background: '#ffffff', borderRadius: '16px', padding: '28px', border: '1px solid #e7e2da', boxShadow: '0 4px 16px rgba(28, 25, 23, 0.04)' }}>
              <div style={{ display: 'flex', gap: '3px', color: '#d97706', marginBottom: '14px' }}>
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
              </div>
              <p style={{ fontSize: '0.9rem', color: '#57534e', lineHeight: 1.6, marginBottom: '20px', fontStyle: 'italic' }}>
                “We formed our drone team in under 2 minutes. The match engine paired our firmware engineer with our perception lead with zero schedule conflicts. We won 1st Place at the expo.”
              </p>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#1c1917' }}>Maya Lin</div>
                <div style={{ fontSize: '0.75rem', color: '#78716c' }}>Student Lead, Senior Computer Science</div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div style={{ background: '#ffffff', borderRadius: '16px', padding: '28px', border: '1px solid #e7e2da', boxShadow: '0 4px 16px rgba(28, 25, 23, 0.04)' }}>
              <div style={{ display: 'flex', gap: '3px', color: '#d97706', marginBottom: '14px' }}>
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
                <Star size={16} fill="#d97706" />
              </div>
              <p style={{ fontSize: '0.9rem', color: '#57534e', lineHeight: 1.6, marginBottom: '20px', fontStyle: 'italic' }}>
                “No more carrying ghost teammates. The contribution analytics show exactly who wrote code and who completed reviews. Everyone stays accountable.”
              </p>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: '800', color: '#1c1917' }}>David K.</div>
                <div style={{ fontSize: '0.75rem', color: '#78716c' }}>Junior Software Engineering Major</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section style={{ padding: '64px 0', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#c25e38',
              marginBottom: '6px',
            }}>
              Questions & Answers
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', letterSpacing: '-0.03em', color: '#1c1917' }}>
              Frequently Asked Questions
            </h2>
            <p style={{ fontSize: '0.925rem', color: '#57534e', marginTop: '6px' }}>
              Everything you need to know about team matching, peer review, and academic grading oversight.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  style={{
                    background: '#ffffff',
                    borderRadius: '14px',
                    border: isOpen ? '1px solid #c25e38' : '1px solid #e7e2da',
                    padding: '20px 24px',
                    cursor: 'pointer',
                    transition: 'all 150ms ease',
                    boxShadow: isOpen ? '0 4px 16px rgba(194, 94, 56, 0.08)' : '0 2px 6px rgba(28, 25, 23, 0.02)',
                  }}
                  onClick={() => toggleFaq(idx)}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}>
                    <span style={{ fontSize: '0.95rem', fontWeight: '700', color: '#1c1917' }}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      color="#c25e38"
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 200ms ease',
                        flexShrink: 0,
                      }}
                    />
                  </div>

                  {isOpen && (
                    <div style={{
                      marginTop: '12px',
                      paddingTop: '12px',
                      borderTop: '1px solid #e7e2da',
                      fontSize: '0.875rem',
                      color: '#57534e',
                      lineHeight: 1.6,
                    }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CONVERSION BANNER */}
      <section style={{ padding: '40px 0 20px 0', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ maxWidth: '840px' }}>
          <div style={{
            padding: '52px 36px',
            textAlign: 'center',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(194, 94, 56, 0.08) 0%, rgba(217, 119, 6, 0.06) 100%), #ffffff',
            border: '1px solid #f2cebe',
            boxShadow: '0 16px 40px -10px rgba(194, 94, 56, 0.12)',
          }}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '800',
              letterSpacing: '-0.025em',
              marginBottom: '10px',
              color: '#1c1917',
            }}>
              Ready to launch your capstone team?
            </h2>
            <p style={{
              fontSize: '1rem',
              color: '#57534e',
              maxWidth: '520px',
              margin: '0 auto 28px auto',
              lineHeight: 1.6,
            }}>
              Set up your student profile in 2 minutes, explore active capstone projects, or test multi-skill matchmaking with live cohort data.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <a
                href="/register"
                className="btn btn-primary"
                style={{ padding: '12px 28px', fontSize: '0.925rem', borderRadius: '9999px', boxShadow: '0 4px 14px rgba(194, 94, 56, 0.28)' }}
              >
                <span>Create Student Account</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="/projects"
                className="btn btn-secondary"
                style={{ padding: '12px 24px', fontSize: '0.925rem', borderRadius: '9999px' }}
              >
                <span>Browse All Projects</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Responsive Layout Styles */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .bento-grid {
            grid-template-columns: 1fr !important;
          }
          div[style*="gridColumn: 'span 7'"],
          div[style*="gridColumn: 'span 5'"] {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
