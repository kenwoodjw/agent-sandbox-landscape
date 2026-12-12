import { memo } from 'react'

// The top of each module is a 2:1 diamond, positioned by its center.
function Block({ x, y, width, height, tone = 'ceramic', children }) {
  const d = width / 2
  return (
    <g transform={`translate(${x} ${y})`} className={`module-${tone}`}>
      <path d={`M${-width} 0 l${width} ${d} v${height} l${-width} ${-d}Z`} fill="var(--west)" />
      <path d={`M${width} 0 l${-width} ${d} v${height} l${width} ${-d}Z`} fill="var(--east)" />
      <path d={`M${-width} 0 L0 ${-d} ${width} 0 0 ${d}Z`} fill="var(--top)" />
      {children}
    </g>
  )
}

function Node({ x, y, stack = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-48 0 0 -24 48 0 0 24Z" fill="var(--plan-shadow)" stroke="none" transform="translate(0 6)" />
      <Block x={0} y={-6} width={46} height={7} />
      {stack ? [-17, -28, -39].map(level => (
        <Block key={level} x={0} y={level} width={32} height={7}>
          <path d="M-26 17  -21 19.5" stroke="var(--wire)" strokeWidth="2" />
        </Block>
      )) : (
        <>
          <Block x={0} y={-34} width={24} height={28} />
          <path d="M-11 -34 0 -39.5 11 -34 0 -28.5Z" stroke="var(--wire)" fill="var(--wire)" fillOpacity=".15" />
        </>
      )}
    </g>
  )
}

export function AtlasMark() {
  return (
    <svg width="30" height="32" viewBox="0 0 30 32" aria-hidden="true">
      <path d="M15 1 29 8.5 15 16 1 8.5Z" fill="var(--brand-light)" />
      <path d="M1 11.5 13.7 18.4V31L1 24.1Z" fill="var(--brand)" />
      <path d="M16.3 18.4 29 11.5V24L16.3 31Z" fill="currentColor" />
    </svg>
  )
}

function Architecture() {
  return (
    <svg className="explore-plan" viewBox="0 0 640 248" fill="none" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <pattern id="plan-grid" width="64" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 0 64 32M0 32 64 0" stroke="var(--grid)" strokeWidth=".7" />
          <circle cx="32" cy="16" r="1.3" fill="var(--pin)" />
        </pattern>
        <linearGradient id="cube-face" x2=".8" y2="1">
          <stop stopColor="color-mix(in srgb, var(--brand) 78%, white)" />
          <stop offset="1" stopColor="var(--tone)" />
        </linearGradient>
        <linearGradient id="cube-side" x2="0" y2="1">
          <stop stopColor="var(--brand)" />
          <stop offset="1" stopColor="var(--brand-deep)" />
        </linearGradient>
      </defs>

      <path fill="url(#plan-grid)" d="M0 0H640V248H0Z" />
      <g stroke="var(--trace)" strokeWidth="1.2">
        <path d="M0 160 96 112 192 160 256 128M320 160 512 64 640 128M320 160 448 224 544 176 640 224" />
        <path d="M32 240 160 176 224 208 416 112 480 144 608 80M576 0 384 96 224 16 96 80 0 32" />
        <path d="M128 0 256 64 192 96 320 160 128 256M640 144 512 208 448 176 288 256" />
      </g>
      <g stroke="var(--wire)" strokeWidth="1.6">
        <path d="M0 64 128 128 192 96 320 160 512 64 608 112 656 88M192 224 320 160 448 224 512 192 640 256" />
        <path d="M64 256 160 208 192 224 256 256M416 16 512 64 640 0" strokeDasharray="4 4" />
        {[[72,100],[192,96],[448,96],[448,224],[608,112],[160,208],[568,220]].map(([x,y]) => (
          <circle key={x + '-' + y} cx={x} cy={y} r="3" fill="var(--panel)" />
        ))}
      </g>

      <g stroke="var(--edge)" strokeWidth="1.1">
        <g className="plan-satellites">
          <Node x={128} y={128} stack />
          <Node x={512} y={64} />
          <Node x={192} y={204} />
          <Node x={512} y={192} stack />
        </g>
        <path d="M197 160 320 98.5 443 160 320 221.5Z" strokeDasharray="4 4" stroke="var(--wire)" />
        <path d="M212 175 320 121 428 175 320 229Z" fill="var(--plan-shadow)" stroke="none" />
        <Block x={320} y={158} width={101} height={9} />
        <Block x={320} y={146} width={101} height={9}>
          <path d="M-90 10 -78 16M-73 18.5 -68 21" stroke="var(--wire)" strokeWidth="2.5" />
          <path d="M65 37.5 86 27" stroke="var(--edge)" strokeWidth="2.5" />
        </Block>
        <path d="M242 146 320 107 398 146 320 185Z" stroke="var(--wire)" fill="var(--wire)" fillOpacity=".08" />
        <path d="M320 27V107L242 146M320 107 398 146" stroke="var(--wire)" strokeDasharray="3 4" />
        <Block x={320} y={78} width={43} height={51} tone="core">
          <path d="M-19 0 0 -9.5 19 0 0 9.5Z" stroke="color-mix(in srgb, var(--brand) 14%, white)" strokeWidth="1.6" />
          <path d="M-32 23 -23 36 -32 41M-18 46 -9 50.5" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M25 45 25 54M30 42.5 30 51.5M35 40 35 49" stroke="var(--brand-light)" strokeWidth="1.8" />
        </Block>
        <Block x={320} y={66} width={78} height={80} tone="glass">
          <path d="M-78 0 0 39 78 0M0 39V119" stroke="var(--wire)" />
          <path d="M-78 10V0L-68 -5M68 -5 78 0V10M-10 114 0 119 10 114" stroke="var(--wire)" strokeWidth="2.4" />
        </Block>
      </g>
    </svg>
  )
}

export default memo(Architecture)
