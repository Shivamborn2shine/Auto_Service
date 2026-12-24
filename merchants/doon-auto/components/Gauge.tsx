import { motion, type MotionValue } from 'framer-motion';

/** Instrument-cluster speedometer, solid fills only. Needle angle is driven from outside. */
const START = 135, SWEEP = 270, CX = 100, CY = 100;
const pt = (deg: number, r: number) => { const a = (deg * Math.PI) / 180; return [CX + Math.cos(a) * r, CY + Math.sin(a) * r] as const; };
export const angleFor = (v: number) => START + SWEEP * Math.max(0, Math.min(1, v)) - 270; // needle is drawn pointing up (270°)

export function Gauge({ lit = 1, needle, needleDeg, className = '', label = 'km/h', stagger = 0 }: { lit?: number; needle?: MotionValue<number>; needleDeg?: number; className?: string; label?: string; stagger?: number }) {
  const ticks = Array.from({ length: 41 }, (_, i) => i);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx={CX} cy={CY} r={96} fill="#0B0C0E" />
      <circle cx={CX} cy={CY} r={92} fill="#15171A" stroke="#292D32" strokeWidth={2} />
      {ticks.map((i) => {
        const v = i / 40;
        const major = i % 5 === 0;
        const [x1, y1] = pt(START + SWEEP * v, major ? 70 : 76);
        const [x2, y2] = pt(START + SWEEP * v, 84);
        const on = v <= lit;
        const red = v > 0.8;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={major ? 3 : 1.4} strokeLinecap="round"
          stroke={on ? (red ? '#FF5C00' : '#F7F7F7') : '#2E3238'} style={{ transition: 'stroke .15s', transitionDelay: stagger ? `${i * stagger}ms` : undefined }} />;
      })}
      {[0, 2, 4, 6, 8].map((n, k) => {
        const [x, y] = pt(START + (SWEEP * n) / 8 * 1, 56);
        return <text key={n} x={x} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={lit >= n / 8 ? '#C3C8CE' : '#2E3238'} style={{ transition: 'fill .2s', transitionDelay: stagger ? `${n * 5 * stagger}ms` : undefined }} fontFamily="Saira Condensed, sans-serif">{k * 40}</text>;
      })}
      <text x={CX} y={CY + 40} textAnchor="middle" fontSize={9} letterSpacing={2} fill="#8A9099" fontFamily="Barlow, sans-serif">{label.toUpperCase()}</text>
      <motion.g style={{ rotate: needle ?? needleDeg ?? angleFor(0), originX: '100px', originY: '100px' }}>
        <path d="M98 100 L100 26 L102 100 Z" fill="#FF5C00" />
      </motion.g>
      <circle cx={CX} cy={CY} r={9} fill="#292D32" stroke="#C3C8CE" strokeWidth={2} />
    </svg>
  );
}
