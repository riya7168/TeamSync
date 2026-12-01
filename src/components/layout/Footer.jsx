'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, GraduationCap } from 'lucide-react';
import Logo from '../common/Logo';

export default function Footer() {
  const pathname = usePathname();

  // Hide global footer on dedicated auth split-screen pages
  if (pathname === '/login' || pathname === '/register') {
    return null;
  }

  return (
    <footer style={{
      borderTop: '1px solid rgba(214, 207, 197, 0.7)',
      backgroundColor: '#f2eee6',
      padding: '40px 0 28px 0',
      marginTop: 'auto',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '32px',
          marginBottom: '32px',
        }}>
          {/* Brand Column */}
          <div>
            <div style={{ marginBottom: '12px' }}>
              <Logo size={28} textSize="1.15rem" />
            </div>
            <p style={{ fontSize: '0.85rem', color: '#57534e', lineHeight: 1.6, marginBottom: '14px' }}>
              Collaborative team formation and project management platform designed for universities, capstones, and multi-disciplinary student cohorts.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#78716c' }}>
              <GraduationCap size={15} />
              <span>Academic Engineering Capstone 2026</span>
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#1c1917', marginBottom: '12px' }}>
              Platform
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '0.85rem', color: '#57534e' }}>
              <li><Link href="/projects">Browse Projects</Link></li>
              <li><Link href="/projects/proj-teamsync/matches">Match Simulator</Link></li>
              <li><Link href="/teams/team-alpha/tasks">Task Kanban Board</Link></li>
              <li><Link href="/teams/team-alpha/analytics">Team Analytics</Link></li>
              <li><Link href="/teams/team-alpha/feedback">Peer Reviews & Feedback</Link></li>
            </ul>
          </div>

          {/* Quick Access */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#1c1917', marginBottom: '12px' }}>
              Resources
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '0.85rem', color: '#57534e' }}>
              <li><Link href="/projects/new">Post a Project Brief</Link></li>
              <li><Link href="/dashboard">My Workspace</Link></li>
              <li><Link href="/profile">Student Competencies</Link></li>
              <li><Link href="/admin">Team Owner &amp; Evaluation Hub</Link></li>
            </ul>
          </div>

          {/* Institutional Security & Standards */}
          <div>
            <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#1c1917', marginBottom: '12px' }}>
              Trust & Compliance
            </h4>
            <p style={{ fontSize: '0.825rem', color: '#57534e', lineHeight: 1.6, marginBottom: '12px' }}>
              FERPA-compliant student records architecture, encrypted peer reviews, and institutional Single Sign-On (SSO).
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#c25e38', fontWeight: '600' }}>
              <ShieldCheck size={15} />
              <span>Institutional Enterprise Ready</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(214, 207, 197, 0.7)',
          paddingTop: '18px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.8rem',
          color: '#78716c',
          gap: '12px',
        }}>
          <div>
            © 2026 TeamSync — Capstone & Academic Collaboration Platform
          </div>
          <div style={{ display: 'flex', gap: '18px' }}>
            <Link href="/projects">Projects</Link>
            <Link href="/login">Sign In</Link>
            <Link href="/register">Register</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
