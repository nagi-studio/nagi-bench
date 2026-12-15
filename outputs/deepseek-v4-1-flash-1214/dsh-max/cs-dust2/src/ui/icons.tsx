import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

export const IconHealth: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3Z" fill="currentColor" />
  </svg>
);

export const IconArmor: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 2.4 4.5 5.4v6.1c0 4.7 3.1 8.5 7.5 10.1 4.4-1.6 7.5-5.4 7.5-10.1V5.4L12 2.4Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M12 6.2v11.3c2.8-1.4 4.6-4 4.6-7.1V7.7L12 6.2Z" fill="currentColor" opacity="0.85" />
  </svg>
);

export const IconBomb: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3.2" y="7.2" width="17.6" height="12.2" rx="2.2" stroke="currentColor" strokeWidth="1.9" />
    <rect x="7" y="10.2" width="7" height="4.2" rx="1" fill="currentColor" />
    <path d="M17 10.5v3.6M8.2 7V4.6M11.2 7V4.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="17.1" cy="16" r="1.3" fill="currentColor" />
  </svg>
);

export const IconSkull: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 2.6c-4.6 0-8 3.2-8 7.7 0 2.6 1.2 4.4 3 5.5v3.2c0 .8.6 1.4 1.4 1.4h7.2c.8 0 1.4-.6 1.4-1.4v-3.2c1.8-1.1 3-2.9 3-5.5 0-4.5-3.4-7.7-8-7.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="9" cy="10.6" r="1.7" fill="currentColor" />
    <circle cx="15" cy="10.6" r="1.7" fill="currentColor" />
    <path d="M11 14.4h2l-.6 2h-.8l-.6-2Z" fill="currentColor" />
  </svg>
);

export const IconPin: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 21s6.5-5.5 6.5-11A6.5 6.5 0 0 0 5.5 10c0 5.5 6.5 11 6.5 11Z" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="12" cy="10" r="2.4" fill="currentColor" />
  </svg>
);

export const IconCrosshair: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 2v5M12 17v5M2 12h5M17 12h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const IconHeadshot: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="8.2" r="4.3" stroke="currentColor" strokeWidth="1.9" />
    <path d="M5 21c.7-3.8 3.4-6 7-6s6.3 2.2 7 6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="12" cy="8.2" r="1.2" fill="currentColor" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="m4.5 12.5 5 5 10-11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconLock: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="5" y="10.5" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.9" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);
