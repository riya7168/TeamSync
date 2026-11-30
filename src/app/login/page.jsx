'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import Logo from '../../components/common/Logo';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeDemo, setActiveDemo] = useState(null);

  const demoAccounts = [
    {
      id: 'alex',
      label: 'Alex Chen',
      sublabel: 'Student Contributor',
      email: 'alex.chen@university.edu',
      password: 'TeamSync2026!',
    },
    {
      id: 'hannah',
      label: 'Hannah Abbott',
      sublabel: 'Project Owner',
      email: 'hannah.abbott@university.edu',
      password: 'TeamSync2026!',
    },
  ];

  const handleApplyDemo = (demo) => {
    setEmail(demo.email);
    setPassword(demo.password);
    setActiveDemo(demo.id);
    setError('');
  };

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    setError('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid email or password.');
        setLoading(false);
        return;
      }

      // Success: redirect to destination or dashboard
      router.push(redirectUrl);
      router.refresh();
    } catch (err) {
      setError(err.message || 'Unable to connect to authentication server. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: '440px',
      background: '#ffffff',
      borderRadius: '20px',
      padding: '36px 32px',
      border: '1px solid #e7e2da',
      boxShadow: '0 12px 36px -4px rgba(28, 25, 23, 0.06), 0 4px 12px rgba(28, 25, 23, 0.03)',
      margin: '16px 0',
    }}>
      {/* Header */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{
          fontSize: '0.725rem',
          fontWeight: '700',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#c25e38',
          marginBottom: '6px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <Sparkles size={13} />
          <span>Welcome back</span>
        </div>

        <h2 style={{
          fontSize: '1.65rem',
          fontWeight: '800',
          letterSpacing: '-0.03em',
          color: '#1c1917',
          lineHeight: 1.2,
          marginBottom: '6px',
        }}>
          Sign in to your team
        </h2>

        <p style={{ fontSize: '0.875rem', color: '#78716c', lineHeight: 1.5 }}>
          Pick up where your team left off or explore new matches.
        </p>
      </div>

      {/* Demo Quick-Fill Pill Bar */}
      <div style={{
        marginBottom: '22px',
        padding: '12px 14px',
        background: '#faf8f5',
        border: '1px solid #ede8e1',
        borderRadius: '12px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '8px',
        }}>
          <span style={{ fontSize: '0.72rem', fontWeight: '700', color: '#57534e', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Quick Demo Login:
          </span>
          <span style={{ fontSize: '0.68rem', color: '#a8a29e' }}>Click to autofill</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {demoAccounts.map((demo) => {
            const isSelected = activeDemo === demo.id && email === demo.email;
            return (
              <button
                key={demo.id}
                type="button"
                onClick={() => handleApplyDemo(demo)}
                style={{
                  padding: '7px 10px',
                  borderRadius: '8px',
                  border: isSelected ? '1.5px solid #c25e38' : '1px solid #d6cfc5',
                  background: isSelected ? '#fbf0eb' : '#ffffff',
                  color: isSelected ? '#c25e38' : '#1c1917',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  transition: 'all 150ms ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <UserCheck size={12} color={isSelected ? '#c25e38' : '#78716c'} />
                  <span style={{ fontWeight: '700' }}>{demo.label}</span>
                </div>
                <span style={{ fontSize: '0.675rem', color: '#78716c', fontWeight: '400' }}>{demo.sublabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Error Alert Banner */}
      {error && (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '11px 14px',
            backgroundColor: '#fef2f2',
            color: '#991b1b',
            border: '1px solid #fecaca',
            borderRadius: '10px',
            marginBottom: '18px',
            fontSize: '0.825rem',
            lineHeight: 1.4,
          }}
        >
          <AlertCircle size={16} style={{ flexShrink: 0, color: '#dc2626' }} />
          <div style={{ flex: 1 }}>{error}</div>
        </div>
      )}

      {/* Sign-in Form */}
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label
            htmlFor="login-email"
            style={{
              display: 'block',
              fontSize: '0.8rem',
              fontWeight: '600',
              marginBottom: '6px',
              color: '#44403c',
            }}
          >
            University Email Address
          </label>
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#a8a29e',
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}>
              <Mail size={16} />
            </div>
            <input
              id="login-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="you@university.edu"
              style={{
                width: '100%',
                padding: '11px 13px 11px 38px',
                borderRadius: '10px',
                border: '1px solid #d6cfc5',
                fontSize: '0.875rem',
                color: '#1c1917',
                backgroundColor: '#ffffff',
                outline: 'none',
                transition: 'border-color 150ms ease, box-shadow 150ms ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#c25e38';
                e.target.style.boxShadow = '0 0 0 3px rgba(194, 94, 56, 0.12)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d6cfc5';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>
        </div>

        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '6px',
          }}>
            <label
              htmlFor="login-password"
              style={{
                fontSize: '0.8rem',
                fontWeight: '600',
                color: '#44403c',
              }}
            >
              Password
            </label>
            <span style={{ fontSize: '0.725rem', color: '#78716c' }}>
              Default: <code style={{ background: '#f5f5f4', padding: '1px 4px', borderRadius: '4px' }}>TeamSync2026!</code>
            </span>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#a8a29e',
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}>
              <Lock size={16} />
            </div>
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter your password"
              style={{
                width: '100%',
                padding: '11px 44px 11px 38px',
                borderRadius: '10px',
                border: '1px solid #d6cfc5',
                fontSize: '0.875rem',
                color: '#1c1917',
                backgroundColor: '#ffffff',
                outline: 'none',
                transition: 'border-color 150ms ease, box-shadow 150ms ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#c25e38';
                e.target.style.boxShadow = '0 0 0 3px rgba(194, 94, 56, 0.12)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d6cfc5';
                e.target.style.boxShadow = 'none';
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: '#78716c',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '4px',
              }}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '10px',
            backgroundColor: loading ? '#d6cfc5' : '#c25e38',
            color: '#ffffff',
            fontWeight: '700',
            fontSize: '0.925rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginTop: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'background-color 150ms ease, transform 100ms ease',
            boxShadow: '0 2px 8px rgba(194, 94, 56, 0.25)',
            border: 'none',
          }}
          onMouseOver={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = '#a84c2a';
          }}
          onMouseOut={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = '#c25e38';
          }}
        >
          {loading ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              <span>Verifying credentials...</span>
            </>
          ) : (
            <>
              <span>Sign in</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </form>

      {/* Switch to Register */}
      <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: '#78716c' }}>
        Don&apos;t have an account yet?{' '}
        <Link
          href={`/register${redirectUrl !== '/dashboard' ? `?redirect=${encodeURIComponent(redirectUrl)}` : ''}`}
          style={{ fontWeight: '700', color: '#c25e38', textDecoration: 'none' }}
        >
          Create an account
        </Link>
      </div>

      {/* Supabase Security Badge */}
      <div style={{
        marginTop: '22px',
        padding: '12px 14px',
        borderRadius: '12px',
        backgroundColor: '#faf8f5',
        border: '1px solid #ede8e1',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
      }}>
        <ShieldCheck size={18} color="#c25e38" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div style={{ fontSize: '0.725rem', color: '#57534e', lineHeight: 1.45 }}>
          <div style={{ fontWeight: '700', color: '#1c1917', marginBottom: '2px' }}>
            Supabase PostgreSQL Authentication
          </div>
          Encrypted sessions with strict role-based access control and live multi-project isolation.
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
      backgroundColor: '#f8f6f1',
    }}>
      {/* LEFT COLUMN: EDITORIAL BRANDING & PRINCIPLE */}
      <div className="concentric-rings-bg" style={{
        padding: '44px 48px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        borderRight: '1px solid #e7e2da',
      }}>
        {/* Brand Logo */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
            <Logo size={32} textSize="1.25rem" />
          </Link>
        </div>

        {/* Hero Narrative */}
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '440px', margin: '32px 0' }}>
          <div style={{
            fontSize: '0.725rem',
            fontWeight: '700',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: '#c25e38',
            marginBottom: '12px',
          }}>
            Intelligent Team Formation
          </div>

          <h1 style={{
            fontSize: 'clamp(1.9rem, 2.7vw, 2.45rem)',
            fontWeight: '800',
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            color: '#1c1917',
            marginBottom: '14px',
          }}>
            Different strengths.<br />
            <span style={{ color: '#c25e38' }}>One shared goal.</span>
          </h1>

          <p style={{
            fontSize: '0.925rem',
            color: '#57534e',
            lineHeight: 1.6,
            marginBottom: '26px',
          }}>
            TeamSync pairs student developers using multi-dimensional skill profiles, schedule synchronization, and verifiable peer accountability.
          </p>

          {/* Frosted Quote Card */}
          <div style={{
            background: 'rgba(255, 253, 250, 0.9)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.95)',
            borderRadius: '16px',
            padding: '20px 24px',
            boxShadow: '0 8px 24px rgba(28, 25, 23, 0.04)',
            position: 'relative',
          }}>
            <div style={{
              color: '#c25e38',
              fontSize: '2.2rem',
              lineHeight: 1,
              fontFamily: 'Georgia, serif',
              marginBottom: '4px',
            }}>
              “
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: '600', color: '#1c1917', lineHeight: 1.5, marginBottom: '10px' }}>
              When every team member brings clear strengths and aligned hours, capstones turn into industry-ready ventures.
            </div>
            <div style={{
              fontSize: '0.68rem',
              fontWeight: '700',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: '#78716c',
            }}>
              The TeamSync Academic Standard
            </div>
          </div>
        </div>

        {/* Left Footer Tagline */}
        <div style={{ position: 'relative', zIndex: 1, fontSize: '0.78rem', color: '#78716c' }}>
          Skills, schedules, compatibility — all synchronized in Supabase.
        </div>
      </div>

      {/* RIGHT COLUMN: LOGIN FORM */}
      <div style={{
        padding: '40px 32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
      }}>
        {/* Top spacer */}
        <div style={{ width: '100%', maxWidth: '440px', height: '16px' }} />

        {/* Suspense boundary for useSearchParams */}
        <Suspense fallback={
          <div style={{
            width: '100%',
            maxWidth: '440px',
            background: '#ffffff',
            borderRadius: '20px',
            padding: '36px 32px',
            border: '1px solid #e7e2da',
            textAlign: 'center',
            color: '#78716c',
          }}>
            <Loader2 size={24} className="animate-spin" style={{ margin: '0 auto 12px', color: '#c25e38' }} />
            <span>Loading authentication...</span>
          </div>
        }>
          <LoginForm />
        </Suspense>

        {/* Bottom Navigation */}
        <div style={{
          width: '100%',
          maxWidth: '440px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.78rem',
          color: '#78716c',
          padding: '0 4px',
        }}>
          <Link href="/" style={{ color: '#57534e', fontWeight: '600', textDecoration: 'none' }}>
            ← Back to homepage
          </Link>
          <span>© 2026 TeamSync</span>
        </div>
      </div>
    </div>
  );
}
