'use client';

export default function Logo({ size = 32, showText = true, textSize = '1.25rem', textColor = '#1c1917' }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <linearGradient id="tsTerracottaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c25e38" />
            <stop offset="100%" stopColor="#d97736" />
          </linearGradient>
          <filter id="tsGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#c25e38" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Outer Rounded Squircle with Subtle Drop Shadow */}
        <rect
          width="36"
          height="36"
          rx="10"
          fill="url(#tsTerracottaGrad)"
          filter="url(#tsGlow)"
        />

        {/* Inner Synchronized Team Collaboration Node Ring */}
        {/* Node 1 (Top Center) */}
        <circle cx="18" cy="11.5" r="2.4" fill="#ffffff" />
        
        {/* Node 2 (Bottom Left) */}
        <circle cx="11.5" cy="24.5" r="2.4" fill="#ffffff" />
        
        {/* Node 3 (Bottom Right) */}
        <circle cx="24.5" cy="24.5" r="2.4" fill="#ffffff" />

        {/* Interlocking Sync Arcs forming 'T' and Collaboration Flow */}
        <path
          d="M13.5 14H22.5M18 14V23"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Harmonic Dynamic Arc Connecting Nodes */}
        <path
          d="M13.5 24.5C15 25.8 21 25.8 22.5 24.5"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="2.5 2"
          opacity="0.85"
        />
      </svg>

      {showText && (
        <span style={{
          fontWeight: '800',
          fontSize: textSize,
          letterSpacing: '-0.035em',
          color: textColor,
          fontFamily: 'var(--font-sans)',
        }}>
          teamsync
        </span>
      )}
    </div>
  );
}
