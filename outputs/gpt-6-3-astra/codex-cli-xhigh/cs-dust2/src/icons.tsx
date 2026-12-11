import type { Weapon } from './game/gear'

const symbols = {
  gear: (
    <>
      <path d="m9.5 3 .6-1h3.8l.8 2.35 2 .9 2.3-.9 2.4 3.4-1.51 2.2.2 2.16 1.9 1.73-1.62 3.87-2.68-.17-1.65 1.33-.18 2.52h-6L9.5 19l-1.9-1.4-2.5.1-1.76-3.84L5 12l.12-2.16-1.4-2.23 2.4-3.3 2.4.93Z" />
      <circle cx="12" cy="11.7" r="3.25" />
    </>
  ),
  sound: (
    <>
      <path d="m3 9 4 0 5-4v14l-5-4H3Z" fill="currentColor" />
      <path d="M16 8q4 4 0 8M19 5q7 7 0 14" />
    </>
  ),
  mute: (
    <>
      <path d="m3 9 4 0 5-4v14l-5-4H3Z" fill="currentColor" />
      <path d="m16 9 6 6m0-6-6 6" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9.4" />
      <path d="M9 9a3 3 0 1 1 4 2.8q-1 .4-1 1.9m0 3v.3" />
    </>
  ),
  close: <path d="m5 5 14 14M19 5 5 19" />,
  plus: <path d="M8 1h8v7h7v8h-7v7H8v-7H1V8h7Z" fill="currentColor" stroke="none" />,
  shield: (
    <path
      d="M12 1 22 4v7q-1 8-10 12Q3 19 2 11V4L12 1Zm0 3v15q6-3 7-9V6Z"
      fillRule="evenodd"
      fill="currentColor"
      stroke="none"
    />
  ),
  bullet: (
    <path
      d="m1 7 2-5h1l2 5v11H1Zm0 13h5v2H1Zm8-13 2-5h1l2 5v11H9Zm0 13h5v2H9Zm8-13 2-5h1l2 5v11h-5Zm0 13h5v2h-5Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  mouse: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="7" />
      <path d="M12 2v8H5" />
      <path d="M7 8q0-4 3-4v4Z" fill="currentColor" />
    </>
  ),
  pin: (
    <>
      <path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z" />
      <circle cx="12" cy="9.6" r="2.5" />
    </>
  ),
  aim: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 1v6m0 10v6M1 12h6m10 0h6" />
    </>
  ),
  bomb: (
    <>
      <rect x="3" y="6" width="18" height="15" rx="2" />
      <path d="M6 10h5m-5 4h5m4-4h3v7h-3ZM9 6V3h6v3" />
    </>
  ),
  head: (
    <>
      <circle cx="12" cy="11" r="8" />
      <path d="m9 9 6 5m-6 0 6-5M9 19v3h6v-3" />
    </>
  ),
  team: (
    <>
      <circle cx="12" cy="7" r="4" fill="currentColor" />
      <path d="M5 21v-2a7 6 0 0 1 14 0v2Z" fill="currentColor" />
    </>
  ),
  play: <path d="m6 3 14 9L6 21Z" strokeWidth="1.1" fill="currentColor" />,
}
export function Icon({ name, size = 22 }: { name: keyof typeof symbols; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {symbols[name]}
    </svg>
  )
}
export function Crest({ side }: { side: 'CT' | 'T' }) {
  return (
    <svg width="38" height="38" viewBox="0 0 40 40" fill="currentColor" aria-hidden>
      {side === 'CT' ? (
        <>
          <path d="M20 2 36 8l-1 11-4-3 1-5-12-5L8 11l1 5-4 3L4 8Zm0 36L8 28l-2-6 8 5 6 6 6-6 8-5-2 6Z" />
          <path d="m2 12 15 6 3 7 3-7 15-6-5 7-9 4-4 7-4-7-9-4Zm13 0 5-3 5 3-5 7Z" />
        </>
      ) : (
        <>
          <path
            d="m20 2 5 10 12 2-9 9 2 12-10-6-10 6 2-12-9-9 12-2Zm0 8-3 6-6 1 5 5-1 6 5-3 5 3-1-6 5-5-6-1Z"
            fillRule="evenodd"
          />
          <path d="m20 13 2 5 5 .5-4 3 1 4-4-2-4 2 1-4-4-3 5-.5ZM4 21l4 4-1 5-5-10Zm32 0-4 4 1 5 5-10Z" />
        </>
      )}
    </svg>
  )
}
export function Silhouette({ id }: { id: Weapon }) {
  return (
    <svg className="weapon-icon" width="110" height="35" viewBox="0 0 120 36" fill="currentColor" aria-hidden>
      {id === 'edge' ? (
        <path
          d="M28 9q10 13 27 13h22l2 4h4l1-5h21l4-4-5-6H84l-2-6h-4l-1 6H49Zm54 5h22v2H82Z"
          fillRule="evenodd"
        />
      ) : id === 'spark' || id === 'ice' || id === 'comet' ? (
        <g transform="translate(46 0)">
          <path
            d="M8 5h41l2-2h3v3l3 1v7l-5 2 5 15-1 2H43L39 22H28l-4-7H8Zm21 11 2 4h6l-2-4Z"
            fillRule="evenodd"
          />
          {id === 'ice' && <path d="M-7 7H9v6H-7Z" />}
          {id === 'comet' && <path d="M6 4h36v4H6Z" />}
        </g>
      ) : id === 'prism' ? (
        <path d="M1 12h8v2h25l3-3h17v-1h4V7h-7V3h12l2 1h12l2-1h7v6h-8l-3-1v3h15l2 3 24-2 2 2v12h-6L88 20l-5 2 1 6-7 1-4-8h-7l-1 6H54l1-7H38l-8 10-2-1 5-10-3-2H9v1H1Z" />
      ) : (
        <>
          <path d="M1 13h10v1h9V8l3-3 2 8h4v-3h32V8h25v2l3 2h13l12-1 3 2v14h-5l-20-7h-9l-3 2 6 8-10 2-5-11h-9l-2 2-10-2-25-2-1-2H11v1H1Z" />
          {id === 'surge' ? (
            <path d="M46 19h12q1 8-6 15l-12-5Z M61 9V6h8v4Z" />
          ) : (
            <path d="M47 18h11l-3 15-12-2Zm9-9 4-5h12l4 5h-5l-1-2h-8v2Z M32 17l-1 10h5l3-9Z" />
          )}
        </>
      )}
    </svg>
  )
}
