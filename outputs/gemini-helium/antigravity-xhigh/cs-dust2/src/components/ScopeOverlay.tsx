import React from 'react';

interface ScopeOverlayProps {
  zoomLevel: 1 | 2;
}

export const ScopeOverlay: React.FC<ScopeOverlayProps> = ({ zoomLevel }) => {
  return (
    <div className="scope-overlay">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="scope-svg">
        <defs>
          <mask id="scopeMask">
            <rect width="1000" height="1000" fill="white" />
            <circle cx="500" cy="500" r="392" fill="black" />
          </mask>
          <radialGradient id="scopeVignette" cx="50%" cy="50%" r="50%">
            <stop offset="68%" stopColor="rgba(0,0,0,0)" />
            <stop offset="93%" stopColor="rgba(0,0,0,0.45)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.98)" />
          </radialGradient>
        </defs>

        {/* Outer opaque sniper scope tube */}
        <rect width="1000" height="1000" fill="#050608" mask="url(#scopeMask)" />
        <circle cx="500" cy="500" r="392" fill="url(#scopeVignette)" />
        <circle cx="500" cy="500" r="392" fill="none" stroke="#181c20" strokeWidth="14" />
        <circle cx="500" cy="500" r="385" fill="none" stroke="rgba(160,185,205,0.22)" strokeWidth="2" />

        {/* Horizontal & vertical reticle lines */}
        <line x1="108" y1="500" x2="892" y2="500" stroke="rgba(12,14,16,0.92)" strokeWidth="2.4" />
        <line x1="500" y1="108" x2="500" y2="892" stroke="rgba(12,14,16,0.92)" strokeWidth="2.4" />
        {/* Thick outer reticle bars */}
        <line x1="108" y1="500" x2="340" y2="500" stroke="#0b0d0f" strokeWidth="6" />
        <line x1="660" y1="500" x2="892" y2="500" stroke="#0b0d0f" strokeWidth="6" />
        <line x1="500" y1="660" x2="500" y2="892" stroke="#0b0d0f" strokeWidth="6" />

        {/* Subtle mil-dots */}
        {[420, 460, 540, 580].map((v) => (
          <React.Fragment key={v}>
            <circle cx={v} cy="500" r="2.8" fill="#0d0f12" />
            <circle cx="500" cy={v} r="2.8" fill="#0d0f12" />
          </React.Fragment>
        ))}

        {/* Fine center illuminated dot */}
        <circle cx="500" cy="500" r="2.6" fill="#ff3b30" opacity="0.9" />
      </svg>
      <div className="scope-badge">{zoomLevel === 2 ? 'ZOOM 2.5×' : 'ZOOM 1.5×'}</div>
    </div>
  );
};
