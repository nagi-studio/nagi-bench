import { memo } from 'react'
import { walls, sites } from './game/world'
import type { Hud } from './engine'
import { Icon } from './icons'
const Plan = memo(function Plan() {
  return (
    <>
      <defs>
        <pattern id="grid" patternUnits="userSpaceOnUse" width="7.5" height="7.5">
          <path d="M0 7.5V0h7.5" stroke="#b2d2dd" fill="none" strokeOpacity=".135" strokeWidth=".36" />
        </pattern>
        <linearGradient id="cone" x1="0" x2="0" y1="1" y2="0">
          <stop stopColor="#84f8ff" stopOpacity=".55" />
          <stop offset="1" stopColor="#84f8ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="-32.1" y="-31.2" width="64.2" height="61.4" fill="#84939a" fillOpacity=".78" />
      {walls.map((s, i) => (
        <rect
          key={i}
          x={s.x1}
          y={s.z1}
          width={s.x2 - s.x1}
          height={s.z2 - s.z1}
          fill={s.kind === 'crate' || s.kind === 'pot' ? '#435660' : '#14242ede'}
          stroke="#a1acac"
          strokeWidth=".255"
        />
      ))}
      <rect x="-45" y="-45" width="90" height="90" fill="url(#grid)" />
      {(['A', 'B'] as const).map((site) => (
        <g key={site} transform={'translate(' + sites[site].x + ' ' + sites[site].z + ')'}>
          <rect
            x="-5.3"
            y="-5.3"
            width="10.6"
            height="10.6"
            rx="1.6"
            stroke="#ffd06b"
            strokeWidth=".5"
            fill="#855524b8"
          />
          <text fill="#ffda77" fontSize="8.8" y="3.05" textAnchor="middle" fontWeight="900">
            {site}
          </text>
        </g>
      ))}
    </>
  )
})
export function Radar({ hud: h }: { hud: Hud }) {
  const me = h.actors[h.cam]
  return (
    <div className="radar">
      <div className="disc">
        <svg viewBox="-42 -42 84 84">
          <Plan />
          <g transform={'translate(' + me.x + ' ' + me.z + ') rotate(' + (h.yaw * 180) / Math.PI + ')'}>
            <path d="m0 0-11-15H11Z" fill="url(#cone)" />
            <path
              d="m0-4 3.1 7.2L0 2l-3.1 1.2Z"
              strokeLinejoin="round"
              fill="white"
              stroke="#0b202e"
              strokeWidth=".8"
            />
          </g>
          {h.actors
            .filter((a) => a.id !== h.cam && a.alive && (a.team === me.team || a.seen))
            .map((a) => {
              const same = a.team === me.team,
                p = same ? a : a.last
              return (
                <circle
                  key={a.id}
                  cx={p.x}
                  cy={p.z}
                  r="1.85"
                  fill={same ? '#54efff' : '#ff625d'}
                  stroke="#09222e"
                  strokeWidth=".69"
                />
              )
            })}
          <g transform={'translate(' + (h.bomb.x + (h.carrier === h.cam ? 4.3 : 0)) + ' ' + h.bomb.z + ')'}>
            <path
              d="M-2.15-1.74H2.15v3.48h-4.3Z"
              fill={h.site ? '#ff5141' : '#ffd258'}
              stroke="#211e12"
              strokeWidth=".65"
            />
            <path d="M-.9-2.4H.9v.85H-.9Z" fill="#ffd258" />
          </g>
        </svg>
        <b>N</b>
      </div>
      <div className="location">
        <Icon name="pin" size={17} />
        {h.place}
      </div>
    </div>
  )
}
