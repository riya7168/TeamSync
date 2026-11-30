'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  Users,
  FolderKanban,
  SlidersHorizontal,
  LayoutDashboard,
  LogIn,
  UserPlus,
  LogOut,
  User,
  Menu,
  X,
} from 'lucide-react';
import Logo from '../common/Logo';
import UserAvatar from '../common/UserAvatar';
import NotificationDropdown from './NotificationDropdown';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loadSession = () => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (data.authenticated) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadSession();
  }, [pathname]);

  useEffect(() => {
    const handleUserUpdated = (e) => {
      if (e.detail) {
        setUser(e.detail);
      } else {
        loadSession();
      }
    };
    window.addEventListener('teamsync-user-updated', handleUserUpdated);
    return () => window.removeEventListener('teamsync-user-updated', handleUserUpdated);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      router.push('/login');
      router.refresh();
    } catch (err) {
      console.error(err);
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
        padding: '0 clamp(20px, 3.5vw, 48px)',
        boxSizing: 'border-box',
      }}>
        {/* Brand Logo anchored to Left Corner */}
        <a href="/" style={{
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
        }}>
          <Logo size={32} textSize="1.25rem" />
        </a>

        {/* Spacious Centered Navigation Links */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }} className="desktop-nav">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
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
              </a>
            );
          })}
        </nav>

        {/* Right Auth / Profile Controls anchored to Right Corner */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexShrink: 0,
        }}>
          {/* Desktop Auth Controls */}
          {!loading && user ? (
            <div className="desktop-auth" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <NotificationDropdown />

              <a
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
              </a>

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
              <a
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
                onMouseOver={(e) => {
                  e.currentTarget.style.color = '#c25e38';
                  e.currentTarget.style.background = 'rgba(194, 94, 56, 0.08)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = '#57534e';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <LogIn size={15} />
                <span>Sign In</span>
              </a>

              <a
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
              </a>
            </div>
          ) : null}

          {/* Mobile Notification Bell */}
          {!loading && user && (
            <div className="mobile-notif-btn" style={{ display: 'none' }}>
              <NotificationDropdown />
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
              <a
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
              </a>
            );
          })}

          <div style={{ borderTop: '1px solid #e7e2da', paddingTop: '12px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {!loading && user ? (
              <>
                <a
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
                </a>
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
                <a
                  href="/login"
                  className="btn btn-secondary"
                  style={{ flex: 1, padding: '10px', borderRadius: 'var(--radius-md)' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <LogIn size={15} />
                  <span>Sign In</span>
                </a>
                <a
                  href="/register"
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '10px', borderRadius: 'var(--radius-md)' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <UserPlus size={15} />
                  <span>Get Started</span>
                </a>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Responsive Style Overrides */}
      <style jsx global>{`
        @media (max-width: 960px) {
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
