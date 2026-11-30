'use client';

import { useState, useEffect } from 'react';

export default function UserAvatar({
  user,
  src,
  name,
  size = 36,
  borderRadius = '50%',
  style = {},
}) {
  const resolvedSrc = src !== undefined ? src : user?.avatarUrl;
  const resolvedName = name || user?.name || 'Student';
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [resolvedSrc]);

  const initials = resolvedName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'S';

  const baseStyle = {
    width: `${size}px`,
    height: `${size}px`,
    borderRadius,
    flexShrink: 0,
    overflow: 'hidden',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fbf0eb',
    color: '#c25e38',
    border: '1px solid #f2cebe',
    fontWeight: '700',
    fontSize: `${Math.max(10, Math.round(size * 0.4))}px`,
    userSelect: 'none',
    ...style,
  };

  if (resolvedSrc && !imgError) {
    return (
      <div style={baseStyle}>
        <img
          src={resolvedSrc}
          alt={resolvedName}
          onError={() => setImgError(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
    );
  }

  return (
    <div style={baseStyle} title={resolvedName} aria-label={resolvedName}>
      {initials}
    </div>
  );
}
