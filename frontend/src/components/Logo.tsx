import React from 'react';

// The FoundIt mark: an arrow that points you back to what you lost.
export const LogoMark: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = '#00703C' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <path d="M24 4.5L38.5 42 24 34 9.5 42Z" fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />
  </svg>
);

// Small chevron used on custom dropdowns
export const Chevrons: React.FC<{ color?: string }> = ({ color = '#1D1D1F' }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 9l5-5 5 5M7 15l5 5 5-5" />
  </svg>
);

// Grey picture icon shown when a post has no photo
export const PhotoPlaceholder: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <circle cx="9" cy="10" r="1.6" />
    <path d="M21 16l-5-5-8 8" />
  </svg>
);
