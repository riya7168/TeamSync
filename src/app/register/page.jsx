'use client';

import { useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Loader2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Logo from '../../components/common/Logo';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/dashboard';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('STUDENT'); // 'STUDENT' | 'PROJECT_OWNER'
  const [department, setDepartment] = useState('Computer Science');
  const [academicYear, setAcademicYear] = useState(3);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Password strength calculation
  const passwordStrength = useMemo(() => {
    if (!password) return { score: 0, label: '', color: '#d6cfc5' };
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password) || (/[A-Z]/.test(password) && /[a-z]/.test(password))) score += 1;

    switch (score) {
      case 1:
        return { score: 1, label: 'Weak', color: '#ef4444' };
      case 2:
        return { score: 2, label: 'Fair', color: '#f59e0b' };
      case 3:
        return { score: 3, label: 'Good', color: '#3b82f6' };
      case 4:
        return { score: 4, label: 'Strong', color: '#10b981' };
      default:
        return { score: 0, label: '', color: '#d6cfc5' };
    }
  }, [password]);

  const passwordsMatch = password.length > 0 && confirmPassword.length > 0 && password === confirmPassword;
  const passwordsMismatch = confirmPassword.length > 0 && password !== confirmPassword;

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName || cleanName.length < 2) {
      setError('Please provide your full name (at least 2 characters).');
      return;
    }

    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please provide a valid university email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter your password.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          password,
          role,
          department,
          academicYear: Number(academicYear),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Registration failed. Please try again.');
        setLoading(false);
        return;
      }

      // Success: Navigate to destination or dashboard/profile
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
      maxWidth: '460px',
      background: '#ffffff',
      borderRadius: '20px',
      padding: '32px 30px',
      border: '1px solid #e7e2da',
      boxShadow: '0 12px 36px -4px rgba(28, 25, 23, 0.06), 0 4px 12px rgba(28, 25, 23, 0.03)',
      margin: '12px 0',
    }}>
      {/* Header */}
      <div style={{ marginBottom: '18px' }}>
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
          <span>Get Started</span>
        </div>

        <h2 style={{
          fontSize: '1.65rem',
          fontWeight: '800',
          letterSpacing: '-0.03em',
          color: '#1c1917',
          lineHeight: 1.2,
          marginBottom: '6px',
        }}>
          Create your account
        </h2>

        <p style={{ fontSize: '0.85rem', color: '#78716c', lineHeight: 1.45 }}>
          Join your university network to match with capstone teams and projects.
        </p>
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
            marginBottom: '16px',
            fontSize: '0.825rem',
            lineHeight: 1.4,
          }}
        >
          <AlertCircle size={16} style={{ flexShrink: 0, color: '#dc2626' }} />
          <div style={{ flex: 1 }}>{error}</div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {/* Role Selection */}
        <div>
          <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: '700', marginBottom: '6px', color: '#44403c' }}>
            I am joining as:
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              type="button"
              onClick={() => setRole('STUDENT')}
              style={{
                padding: '9px 10px',
                borderRadius: '10px',
                border: role === 'STUDENT' ? '1.5px solid #c25e38' : '1px solid #d6cfc5',
                background: role === 'STUDENT' ? '#fbf0eb' : '#ffffff',
                color: role === 'STUDENT' ? '#c25e38' : '#1c1917',
                fontSize: '0.8rem',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                transition: 'all 150ms ease',
                textAlign: 'left',
              }}
            >
              <GraduationCap size={16} color={role === 'STUDENT' ? '#c25e38' : '#78716c'} />
              <div>
                <div>Student</div>
                <div style={{ fontSize: '0.675rem', fontWeight: '400', color: '#78716c' }}>Contributor</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setRole('PROJECT_OWNER')}
              style={{
                padding: '9px 10px',
                borderRadius: '10px',
                border: role === 'PROJECT_OWNER' ? '1.5px solid #c25e38' : '1px solid #d6cfc5',
                background: role === 'PROJECT_OWNER' ? '#fbf0eb' : '#ffffff',
                color: role === 'PROJECT_OWNER' ? '#c25e38' : '#1c1917',
                fontSize: '0.8rem',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                transition: 'all 150ms ease',
                textAlign: 'left',
              }}
            >
              <Briefcase size={16} color={role === 'PROJECT_OWNER' ? '#c25e38' : '#78716c'} />
              <div>
                <div>Project Lead</div>
                <div style={{ fontSize: '0.675rem', fontWeight: '400', color: '#78716c' }}>Owner / Sponsor</div>
              </div>
            </button>
          </div>
        </div>

        {/* Full Name */}
        <div>
          <label
            htmlFor="reg-name"
            style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '5px', color: '#44403c' }}
          >
            Full Name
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
              <User size={16} />
            </div>
            <input
              id="reg-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. Maya Lin"
              style={{
                width: '100%',
                padding: '10px 12px 10px 38px',
                borderRadius: '9px',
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

        {/* University Email */}
        <div>
          <label
            htmlFor="reg-email"
            style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '5px', color: '#44403c' }}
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
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="you@university.edu"
              style={{
                width: '100%',
                padding: '10px 12px 10px 38px',
                borderRadius: '9px',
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

        {/* Password & Confirm Password */}
        <div>
          <label
            htmlFor="reg-password"
            style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '5px', color: '#44403c' }}
          >
            Password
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
              <Lock size={16} />
            </div>
            <input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              required
              minLength={6}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="At least 6 characters"
              style={{
                width: '100%',
                padding: '10px 44px 10px 38px',
                borderRadius: '9px',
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

          {/* Password Strength Indicator */}
          {password.length > 0 && (
            <div style={{ marginTop: '6px' }}>
              <div style={{ display: 'flex', gap: '4px', height: '4px', marginBottom: '4px' }}>
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    style={{
                      flex: 1,
                      borderRadius: '2px',
                      backgroundColor: passwordStrength.score >= step ? passwordStrength.color : '#e7e2da',
                      transition: 'background-color 200ms ease',
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#78716c' }}>
                <span>Strength: <strong style={{ color: passwordStrength.color }}>{passwordStrength.label}</strong></span>
                <span>Min 6 characters</span>
              </div>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label
            htmlFor="reg-confirm-password"
            style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '5px', color: '#44403c' }}
          >
            Confirm Password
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
              <Lock size={16} />
            </div>
            <input
              id="reg-confirm-password"
              type={showPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="Re-enter password"
              style={{
                width: '100%',
                padding: '10px 44px 10px 38px',
                borderRadius: '9px',
                border: passwordsMismatch ? '1.5px solid #ef4444' : passwordsMatch ? '1.5px solid #10b981' : '1px solid #d6cfc5',
                fontSize: '0.875rem',
                color: '#1c1917',
                backgroundColor: '#ffffff',
                outline: 'none',
                transition: 'border-color 150ms ease, box-shadow 150ms ease',
              }}
              onFocus={(e) => {
                if (!passwordsMismatch && !passwordsMatch) {
                  e.target.style.borderColor = '#c25e38';
                  e.target.style.boxShadow = '0 0 0 3px rgba(194, 94, 56, 0.12)';
                }
              }}
              onBlur={(e) => {
                if (!passwordsMismatch && !passwordsMatch) {
                  e.target.style.borderColor = '#d6cfc5';
                  e.target.style.boxShadow = 'none';
                }
              }}
            />
            {passwordsMatch && (
              <div style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#10b981',
                display: 'flex',
                alignItems: 'center',
              }}>
                <CheckCircle2 size={16} />
              </div>
            )}
          </div>
          {passwordsMismatch && (
            <div style={{ fontSize: '0.72rem', color: '#dc2626', marginTop: '4px' }}>
              Passwords do not match yet.
            </div>
          )}
        </div>

        {/* Department and Academic Year */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div>
            <label
              htmlFor="reg-dept"
              style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '4px', color: '#44403c' }}
            >
              Department
            </label>
            <select
              id="reg-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              style={{
                width: '100%',
                height: '42px',
                padding: '0 8px',
                borderRadius: '9px',
                border: '1px solid #d6cfc5',
                fontSize: '0.8rem',
                backgroundColor: '#ffffff',
                color: '#1c1917',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            >
              <option value="Computer Science">Computer Science</option>
              <option value="Data Science">Data Science</option>
              <option value="Software Engineering">Software Eng.</option>
              <option value="Information Systems">Info Systems</option>
              <option value="Electrical Engineering">Electrical Eng.</option>
              <option value="Design & Media">Design & Media</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="reg-year"
              style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '4px', color: '#44403c' }}
            >
              Academic Year
            </label>
            <select
              id="reg-year"
              value={academicYear}
              onChange={(e) => setAcademicYear(Number(e.target.value))}
              style={{
                width: '100%',
                height: '42px',
                padding: '0 8px',
                borderRadius: '9px',
                border: '1px solid #d6cfc5',
                fontSize: '0.8rem',
                backgroundColor: '#ffffff',
                color: '#1c1917',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            >
              <option value={1}>1st Year (Freshman)</option>
              <option value={2}>2nd Year (Sophomore)</option>
              <option value={3}>3rd Year (Junior)</option>
              <option value={4}>4th Year (Senior)</option>
              <option value={5}>Graduate</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || passwordsMismatch}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: '10px',
            backgroundColor: loading || passwordsMismatch ? '#d6cfc5' : '#c25e38',
            color: '#ffffff',
            fontWeight: '700',
            fontSize: '0.925rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginTop: '4px',
            cursor: loading || passwordsMismatch ? 'not-allowed' : 'pointer',
            transition: 'background-color 150ms ease',
            boxShadow: '0 2px 8px rgba(194, 94, 56, 0.25)',
            border: 'none',
          }}
          onMouseOver={(e) => {
            if (!loading && !passwordsMismatch) e.currentTarget.style.backgroundColor = '#a84c2a';
          }}
          onMouseOut={(e) => {
            if (!loading && !passwordsMismatch) e.currentTarget.style.backgroundColor = '#c25e38';
          }}
        >
          {loading ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              <span>Creating your profile in Supabase...</span>
            </>
          ) : (
            <>
              <span>Create account</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </form>

      {/* Switch to Login */}
      <div style={{ textAlign: 'center', marginTop: '18px', fontSize: '0.85rem', color: '#78716c' }}>
        Already have an account?{' '}
        <Link
          href={`/login${redirectUrl !== '/dashboard' ? `?redirect=${encodeURIComponent(redirectUrl)}` : ''}`}
          style={{ fontWeight: '700', color: '#c25e38', textDecoration: 'none' }}
        >
          Sign in
        </Link>
      </div>

      {/* Supabase Security Badge */}
      <div style={{
        marginTop: '20px',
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
            Supabase PostgreSQL Profile Setup
          </div>
          Your academic identity, department credentials, and project availability are securely stored in Supabase with row-level integrity.
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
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
            Capstone Team Formation
          </div>

          <h1 style={{
            fontSize: 'clamp(1.9rem, 2.7vw, 2.45rem)',
            fontWeight: '800',
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            color: '#1c1917',
            marginBottom: '14px',
          }}>
            Build together.<br />
            <span style={{ color: '#c25e38' }}>Grow together.</span>
          </h1>

          <p style={{
            fontSize: '0.925rem',
            color: '#57534e',
            lineHeight: 1.6,
            marginBottom: '26px',
          }}>
            Join fellow developers, designers, and project leads to turn complex capstone ideas into high-impact software projects.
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
              A great project isn&apos;t just about code—it&apos;s about balancing skills, trust, and transparent accountability.
            </div>
            <div style={{
              fontSize: '0.68rem',
              fontWeight: '700',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: '#78716c',
            }}>
              The TeamSync Standard
            </div>
          </div>
        </div>

        {/* Left Footer Tagline */}
        <div style={{ position: 'relative', zIndex: 1, fontSize: '0.78rem', color: '#78716c' }}>
          Transparent contributions, verifiable reviews, equitable grading.
        </div>
      </div>

      {/* RIGHT COLUMN: REGISTER FORM */}
      <div style={{
        padding: '36px 32px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
      }}>
        {/* Top spacer */}
        <div style={{ width: '100%', maxWidth: '460px', height: '16px' }} />

        {/* Suspense boundary for useSearchParams */}
        <Suspense fallback={
          <div style={{
            width: '100%',
            maxWidth: '460px',
            background: '#ffffff',
            borderRadius: '20px',
            padding: '36px 32px',
            border: '1px solid #e7e2da',
            textAlign: 'center',
            color: '#78716c',
          }}>
            <Loader2 size={24} className="animate-spin" style={{ margin: '0 auto 12px', color: '#c25e38' }} />
            <span>Loading registration...</span>
          </div>
        }>
          <RegisterForm />
        </Suspense>

        {/* Bottom Navigation */}
        <div style={{
          width: '100%',
          maxWidth: '460px',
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
