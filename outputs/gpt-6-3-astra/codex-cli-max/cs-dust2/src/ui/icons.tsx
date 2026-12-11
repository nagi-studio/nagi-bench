import type { Weapon } from '../game/gear'

const icons = {
  prefs: (
    <>
      <path d="m10 2-.7 2.4-2 .9-2.2-1-2.4 4.1 2 1.65v3.9l-2 1.65 2.4 4.1 2.2-1 2 .9.7 2.4h4l.7-2.4 2-.9 2.2 1 2.4-4.1-2-1.65v-3.9l2-1.65-2.4-4.1-2.2 1-2-.9L14 2Z" />
      <circle cx="12" cy="12" r="3.4" />
    </>
  ),
  audio: (
    <>
      <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
      <path d="M16 8q4 4 0 8m2.8-11q7 7 0 14" />
    </>
  ),
  mute: (
    <>
      <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
      <path d="m16 10 5 5m0-5-5 5" />
    </>
  ),
  close: <path d="m5 5 14 14M5 19 19 5" />,
  CT: (
    <>
      <path d="m12 2 9 3v6q0 7-9 11-9-4-9-11V5Z" strokeWidth="2" />
      <path fill="currentColor" stroke="none" d="M6 7.2 12 5l6 2.2V11l-6-2-6 2zm1 5 5-1.5 5 1.5-5 5.4z" />
    </>
  ),
  T: (
    <>
      <path
        stroke="none"
        fill="currentColor"
        d="m2 2 5 2 11 11 1.7-1.7 1.5 1.5-2.1 2.1 3.2 3.2-2.2 2.2-3.2-3.2-2.1 2.1-1.5-1.5 1.7-1.7L4 7zm20 0-5 2-4 4 3 3 4-4zM8 13l-2 2-1.7-1.7-1.5 1.5 2.1 2.1-3.2 3.2 2.2 2.2 3.2-3.2 2.1 2.1 1.5-1.5L9 18l2-2Z"
      />
      <path
        d="m12 1 .65 1.6L14 3l-1.35.45L12 5l-.65-1.55L10 3l1.35-.4z"
        strokeWidth=".75"
        fill="currentColor"
      />
    </>
  ),
  unit: (
    <path
      fill="currentColor"
      stroke="none"
      d="M6.2 10V8c0-8 11.6-8 11.6 0v2.3l-1.6 2v1.6l4.2 2q1.6 1 1.6 3V22H2v-3.1q0-2 1.6-3l4.2-2v-1.6z"
    />
  ),
  hp: <path stroke="none" fill="currentColor" d="M8.7 1.5h6.6v7h7.2v6.9h-7.2v7.1H8.7v-7H1.5v-7h7.2Z" />,
  armor: (
    <>
      <path
        fill="currentColor"
        stroke="none"
        fillRule="evenodd"
        d="M1.5 4.7 12 1l10.5 3.7v6.5q-.4 7-10.5 12-10-5-10.5-12zm4 2.6L12 5v14q6.5-3.7 6.5-8.8V7.3L12 5Z"
      />
    </>
  ),
  pin: (
    <>
      <path d="M12 22S4.3 14.4 4.3 9a7.7 7.7 0 1 1 15.4 0C19.7 14.4 12 22 12 22Z" />
      <circle cx="12" cy="9" r="2.55" fill="currentColor" stroke="none" />
    </>
  ),
  play: <path fill="currentColor" stroke="none" d="M5 2v20l16-10Z" />,
  check: <path d="m4 12 5 5L20 6" strokeWidth="3" />,
  skull: (
    <path
      fill="currentColor"
      stroke="none"
      fillRule="evenodd"
      d="M12 1Q2 1 2 10v5l4.4 2.2V22H10v-3h1.5v3H13v-3h1.5v3H18v-5l4-2v-5Q22 1 12 1ZM5 9q0 6 5 4v-2Zm14 0-5 2v2q5 2 5-4Z"
    />
  ),
  c4: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M6.5 9h11v4h-11ZM8 17h1m3 0h1m3 0h1M7 5l3-3h4l3 3" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M1 12h5m12 0h5M12 1v5m0 12v5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  bullet: (
    <path
      fill="currentColor"
      stroke="none"
      d="M6 3q3 3 3 6v8H3V9q0-3 3-6m-3 16h6v3H3Zm12-18q3 3 3 6v10h-6V7q0-3 3-6m-3 18h6v3h-6Z"
    />
  )
}
export function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
      aria-hidden
    >
      {icons[name]}
    </svg>
  )
}
const shapes: Record<Weapon, string> = {
  ak: 'M2 12h8v1h8V7h2l2 5h4v-2h14l2-2h8v-2h2v3h18v2h5v2h7l15-2 1 2v11h-3l-16-5h-6l-3 2 3 8-5 1-4-9h-6l-3-2h-3q0 7-8 13l-7-5q7-4 7-10h-3v-2H22v2h-4v-2H2Z',
  m4: 'M2 13h18V7h2l2 5h5V9h25V5h7V3h2v3h10v2h-4v3h4v2h13l1-3h10v14h-3l-11-7H71v2h-5l4 9-5 2-4-10h-5l-2 11-8-1 2-12h-3v-2H21v1h-2v-2H2Z',
  awp: 'M0 15h9v1h29v-3h6v2h3v-5h-5V6h12V4h4v2h7V4h5v8h-5v-2h-3v4h3v2h15v-2h17v11H81l-8-5h-8v2l4 6-6 2-5-9h-5v5h-7v-6H33v-2H0ZM51 10v4h7v-4Z',
  knife: 'M1 18q7 7 23 7h33l1 4h4l1-6h31l4-4-4-5H63l-1-5h-4l-2 5H18Z',
  eagle: 'M22 6h50V4h4v3h3v8h-6l6 15H66l-5-11H50l-2-6H22Z',
  glock: 'M26 6h46v8h-4l6 15H62l-5-10H46l-3-5H26Z',
  usp: 'M12 8h22V6h43v8h-4l5 15H67l-5-10H52l-4-6H12Z'
}
export function Gun({ id }: { id: Weapon }) {
  return (
    <svg className={'gun ' + id} viewBox="0 0 100 34" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d={shapes[id]} />
    </svg>
  )
}
