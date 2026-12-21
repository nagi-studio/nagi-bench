import type { WeaponId } from '../sim/weapons';

/** 手绘的武器剪影（枪口朝左） */
const PATHS: Record<WeaponId | 'c4', { vb: string; d: string }> = {
  ak47: {
    vb: '0 0 100 32',
    d: 'M2 11h5V8h2v3h14V8h17l2-2h16l4 3h12l24-1v13l-6 1-18-7h-6l3 11h-6l-5-11h-6c0 6-3 11-7 15l-6-3c4-4 6-8 6-12H23v-3H2z',
  },
  m4a4: {
    vb: '0 0 100 32',
    d: 'M2 11h12V6h3v3h16V7h9V3h9v4h14v3h11l2-2h20v15h-4l-6-8H73l3 13h-6l-5-12h-6l2 14h-9l-2-14H34v5h-4v-5H17v-2H2z',
  },
  awp: {
    vb: '0 0 120 32',
    d: 'M0 11h6V9h6v2h28V9h12V7h-5V2h9l2 1h14l2-1h8v6h-8l-2-1v2h20l10 2h16v15h-4l-14-6H88l-4 7h-6l1-8H68v6H58v-6H36l-6-4H0z',
  },
  glock: { vb: '0 0 48 32', d: 'M3 6h39v8h-3l4 15H32l-3-10h-6l-2-3H6v-3H3z' },
  usp: { vb: '0 0 64 32', d: 'M1 7h20V6h36v9h-3l3 14H46l-2-10h-6l-2-4H21v-2H1z' },
  deagle: { vb: '0 0 52 32', d: 'M2 8l3-4h38l3 2v9h-3l5 15H35l-4-11h-7l-2-3H5v-4H2z' },
  knife: { vb: '0 0 60 32', d: 'M2 12c10-7 22-6 34-1l2-3h3v4h17v7H41v4h-3l-2-4C22 22 9 20 2 12z' },
  c4: { vb: '0 0 40 32', d: 'M4 8h6V4h3v4h23v20H4zM9 12v5h12v-5zm15 0v3h3v-3zm5 0v3h3v-3zm-5 5v3h3v-3zm5 0v3h3v-3zM9 21v3h23v-3z' },
};

export function WeaponIcon({ id, className }: { id: WeaponId | 'c4'; className?: string }) {
  const p = PATHS[id];
  return (
    <svg viewBox={p.vb} className={className} aria-hidden="true">
      <path d={p.d} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

export function HeadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="head-icon" aria-label="爆头">
      <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M12 1v7M12 16v7M1 12h7M16 12h7" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}
