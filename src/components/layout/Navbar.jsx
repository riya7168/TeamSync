'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Users,
  FolderKanban,
  SlidersHorizontal,
  LayoutDashboard,
  ShieldCheck,
  LogIn,
  UserPlus,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import Logo from '../common/Logo';
import UserAvatar from '../common/UserAvatar';
import NotificationDropdown from './NotificationDropdown';

const SESSION_CACHE_KEY = 'teamsync_user_ui';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loadSession = useCallback(async (retryCount = 0) => {
    try {
      const res = await fetch('/api/auth/me', {
        cache: 'no-store',
        credentials: 'same-origin',
      });

      if (!res.ok) {
        // Retry once on transient 5xx dev recompile errors without dropping UI auth
        if (retryCount < 1) {
          setTimeout(() => loadSession(retryCount + 1), 400);
          return;
        }
        setLoading(false);
        return;
      }

      const data = await res.json();
      if (data.authenticated && data.user) {
        setUser(data.user);
        try {
          sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify({
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            role: data.user.role,
            avatarUrl: data.user.avatarUrl || null,
          }));
        } catch {}
      } else if (data.authenticated === false) {
        setUser(null);
        try {
          sessionStorage.removeItem(SESSION_CACHE_KEY);
        } catch {}
      }
      setLoading(false);
    } catch {
      if (retryCount < 1) {
        setTimeout(() => loadSession(retryCount + 1), 400);
        return;
      }
      setLoading(false);
    }
  }, []);

  // Hydrate immediately from sessionStorage cache so navigation never flashes logged out,
  // then verify live session with /api/auth/me
  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(SESSION_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.id) {
          setUser(prev => prev || parsed);
          setLoading(false);
        }
      }
    } catch {}
    loadSession(0);
  }, [pathname, loadSession]);

  useEffect(() => {
    const handleUserUpdated = (e) => {
      if (e.detail) {
        setUser(e.detail);
        try {
          sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify({
            id: e.detail.id,
            name: e.detail.name,
            email: e.detail.email,
            role: e.detail.role,
            avatarUrl: e.detail.avatarUrl || null,
          }));
        } catch {}
      } else {
        loadSession(0);
      }
    };
    window.addEventListener('teamsync-user-updated', handleUserUpdated);
    return () => window.removeEventListener('teamsync-user-updated', handleUserUpdated);
  }, [loadSession]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (err) {
      console.error(err);
    } finally {
      try {
        sessionStorage.removeItem(SESSION_CACHE_KEY);
      } catch {}
      setUser(null);
      setMobileMenuOpen(false);
      router.push('/login');
      router.refresh();
    }
  };

  // Hide global navbar on dedicated auth split-screen pages
  if (pathname === '/login' || pathname === '/register') {
    return null;
  }

  const navLinks = [
    {
      label: 'Projects',
      href: '/projects',
      icon: FolderKanban,
      active: pathname.startsWith('/projects') && !pathname.includes('/matches'),
    },
    {
      label: 'Match Simulator',
      href: '/projects/proj-teamsync/matches',
      icon: SlidersHorizontal,
      active: pathname.includes('/matches'),
    },
    {
      label: 'Team Workspace',
      href: '/teams/team-alpha',
      icon: Users,
      active: pathname.startsWith('/teams'),
    },
    {
      label: 'Team Owner',
      href: '/admin',
      icon: ShieldCheck,
      active: pathname.startsWith('/admin'),
    },
    ...(user
      ? [
          {
            label: 'Dashboard',
            href: '/dashboard',
            icon: LayoutDashboard,
            active: pathname === '/dashboard',
          },
        ]
      : []),
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'rgba(248, 246, 241, 0.92)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(214, 207, 197, 0.7)',
      boxShadow: '0 2px 12px rgba(28, 25, 23, 0.03)',
      width: '100%',
    }}>
      {/* Fluid Full-Width Container: anchors brand to left corner and login/auth to right corner */}
      <div style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '68px',
        padding: '0 clamp(16px, 3.5vw, 48px)',
        boxSizing: 'border-box',
      }}>
        {/* Brand Logo anchored to Left Corner */}
        <Link href="/" style={{
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
        }}>
          <Logo size={32} textSize="1.25rem" />
        </Link>

        {/* Spacious Centered Navigation Links */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }} className="desktop-nav">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${link.active ? 'active' : ''}`}
                style={{
                  fontSize: '0.875rem',
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  whiteSpace: 'nowrap',
                  fontWeight: link.active ? '700' : '500',
                  color: link.active ? '#c25e38' : '#57534e',
                  backgroundColor: link.active ? 'rgba(194, 94, 56, 0.1)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <Icon size={16} style={{ opacity: link.active ? 1 : 0.8 }} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Auth / Profile Controls anchored to Right Corner */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          flexShrink: 0,
        }}>
          {/* Desktop Auth Controls */}
          {user ? (
            <div className="desktop-auth" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <NotificationDropdown />

              <Link
                href="/profile"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 13px',
                  borderRadius: '9999px',
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #d6cfc5',
                  color: '#1c1917',
                  fontWeight: '600',
                  fontSize: '0.825rem',
                }}
              >
                <UserAvatar user={user} size={24} />
                <span>{user.name.split(' ')[0]}</span>
                <span className="badge badge-primary" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                  {user.role}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                className="btn btn-secondary"
                style={{
                  padding: '7px 14px',
                  fontSize: '0.8rem',
                  borderRadius: '9999px',
                  gap: '5px',
                }}
                title="Log Out"
              >
                <LogOut size={13} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : !loading ? (
            <div className="desktop-auth" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Link
                href="/login"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '8px 16px',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: '#57534e',
                  borderRadius: '9999px',
                  whiteSpace: 'nowrap',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <LogIn size={15} />
                <span>Sign In</span>
              </Link>

              <Link
                href="/register"
                className="btn btn-primary"
                style={{
                  padding: '8px 18px',
                  fontSize: '0.875rem',
                  borderRadius: '9999px',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                }}
              >
                <UserPlus size={15} />
                <span>Get Started</span>
              </Link>
            </div>
          ) : (
            <div style={{ width: '120px', height: '34px', borderRadius: '9999px', backgroundColor: 'rgba(214, 207, 197, 0.35)' }} />
          )}

          {/* Compact Mobile/Tablet Auth Bar (always shows Notification Bell + User Pill on <= 768px) */}
          {user && (
            <div className="mobile-notif-btn" style={{ display: 'none', alignItems: 'center', gap: '8px' }}>
              <NotificationDropdown />
              <Link
                href="/profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 10px 4px 5px',
                  borderRadius: '9999px',
                  background: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #d6cfc5',
                  color: '#1c1917',
                  fontWeight: '600',
                  fontSize: '0.78rem',
                }}
                title={`${user.name} (${user.role})`}
              >
                <UserAvatar user={user} size={24} />
                <span>{user.name.split(' ')[0]}</span>
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-btn"
            style={{
              display: 'none',
              padding: '7px',
              borderRadius: '8px',
              color: '#1c1917',
              background: '#f2eee6',
            }}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{
          borderTop: '1px solid #e7e2da',
          background: 'rgba(255, 253, 250, 0.98)',
          backdropFilter: 'blur(20px)',
          padding: '16px 24px 24px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}>
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: link.active ? '700' : '500',
                  color: link.active ? '#c25e38' : '#57534e',
                  backgroundColor: link.active ? 'rgba(194, 94, 56, 0.09)' : 'transparent',
                }}
              >
                <Icon size={18} />
                <span>{link.label}</span>
              </Link>
            );
          })}

          <div style={{ borderTop: '1px solid #e7e2da', paddingTop: '12px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {user ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-md)',
                    background: '#ffffff',
                    border: '1px solid #e7e2da',
                    color: '#1c1917',
                    fontWeight: '600',
                    fontSize: '0.875rem',
                  }}
                >
                  <UserAvatar user={user} size={28} />
                  <span>{user.name}</span>
                  <span className="badge badge-primary" style={{ marginLeft: 'auto', fontSize: '0.65rem' }}>
                    {user.role}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-secondary"
                  style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-md)' }}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </>
            ) : !loading ? (
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link
                  href="/login"
                  className="btn btn-secondary"
                  style={{ flex: 1, padding: '10px', borderRadius: 'var(--radius-md)' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <LogIn size={15} />
                  <span>Sign In</span>
                </Link>
                <Link
                  href="/register"
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '10px', borderRadius: 'var(--radius-md)' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <UserPlus size={15} />
                  <span>Get Started</span>
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Responsive Style Overrides */}
      <style jsx global>{`
        @media (max-width: 1120px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: inline-flex !important;
          }
        }
        @media (max-width: 768px) {
          .desktop-auth {
            display: none !important;
          }
          .mobile-notif-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </header>
  );
}
