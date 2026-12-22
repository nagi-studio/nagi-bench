import type { WeaponId } from '../sim/weapons';

/** 手绘 SVG 剪影，与 3D 外形对应 */
const PATHS: Record<WeaponId | 'c4', string> = {
  harrow: 'M0 8h5v2h8v-3h20v2h13v-1h3v4h-3v-1H33l-1 2h-5l3 8h-5l-3-8h-4l-2 6h-4l1-6H5v5H0z',
  lancet: 'M0 7h3l10 1V7h4V4h13v3h8v1h12v3H38v2H25l1 8h-5l-1-8h-3l-2 6h-4l1-6-9 3H0z',
  longcall: 'M0 9h4l10-1V6h2V3h14v3h-2v1h5v1h23v-1h4v4h-4v-1H33v2h-9v5h-4v-5h-3l-2 5h-4l1-5-8 3H0z',
  minnow: 'M12 5h22v6h-3v1H22v3h-3l-1 7h-6l2-10h-2z',
  hush: 'M8 5h18v1h16v4H26v2h-7v3h-3l-1 7H9l2-10H8z',
  anvil: 'M9 3h27v9h-3v2H21v2h-3l-1 8h-7l2-11H9z',
  knife: 'M4 10h13V8h3v2l16-1 6 3-6 3-16-1v2h-3v-2H4z',
  c4: 'M10 6h28v14H10zM14 9h8v5h-8zM25 9h10v2H25zM25 13h10v2H25z',
};

export function WeaponIcon({ id, size = 46 }: { id: WeaponId | 'c4'; size?: number }) {
  return (
    <svg className="wicon" width={size} height={size / 2} viewBox="0 0 50 25" aria-hidden>
      <path d={PATHS[id]} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
export const HeadshotIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-label="爆头">
    <circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 0v5M8 11v5M0 8h5M11 8h5" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="8" cy="8" r="1.5" fill="currentColor" />
  </svg>
);
