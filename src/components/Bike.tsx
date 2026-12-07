import { AnimatePresence, motion } from 'framer-motion';
import { PAINTS, type Build, type Part } from '../data/build';

/**
 * Side-view sample motorcycle, drawn with SOLID fills only (no gradient/clip IDs — those render
 * black on iOS Safari/Brave when several SVGs share an ID). Each part is swappable.
 */
const C = { tyre: '#16171A', tread: '#2A2D33', frame: '#1C1E22', engine: '#2E3238', fin: '#1A1C20', chrome: '#C3C8CE', steel: '#8A9099', lens: '#E8EEF3', seat: '#1B1C1F', brown: '#3A2A1F' };
const pop = { initial: { opacity: 0, scale: 0.85 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.85 }, transition: { type: 'spring', stiffness: 380, damping: 26 } } as const;

function Wheel({ cx, front }: { cx: number; front?: boolean }) {
  const cy = 186;
  return (
    <g>
      <circle cx={cx} cy={cy} r={46} fill={C.tyre} />
      <circle cx={cx} cy={cy} r={42} fill="none" stroke={C.tread} strokeWidth={3} strokeDasharray="5 4" />
      <circle cx={cx} cy={cy} r={33} fill="#0D0E10" stroke={C.chrome} strokeWidth={3} />
      {[0, 30, 60, 90, 120, 150].map((a) => {
        const r = (a * Math.PI) / 180;
        return <line key={a} x1={cx - Math.cos(r) * 31} y1={cy - Math.sin(r) * 31} x2={cx + Math.cos(r) * 31} y2={cy + Math.sin(r) * 31} stroke={C.steel} strokeWidth={1.4} />;
      })}
      {front && <circle cx={cx} cy={cy} r={17} fill="none" stroke={C.steel} strokeWidth={4} />}
      <circle cx={cx} cy={cy} r={7} fill={C.chrome} />
      <circle cx={cx} cy={cy} r={2.5} fill={C.fin} />
    </g>
  );
}

export function Bike({ b, lightOn, onPick, active, className = '' }: { b: Build; lightOn?: boolean; onPick?: (p: Part) => void; active?: Part; className?: string }) {
  const paintHex = PAINTS.find((p) => p.id === b.paint)?.hex ?? PAINTS[0].hex;
  const matte = b.style === 'wrap';
  const paint = matte ? shade(paintHex, -0.28) : paintHex;
  const stripeA = b.paint === 'orange' ? '#F7F7F7' : '#FF5C00';
  const stripeB = b.paint === 'orange' ? '#101114' : '#F7F7F7';
  const hot = (p: Part) => (onPick ? { onClick: () => onPick(p), style: { cursor: 'pointer' } } : {});
  const spots: Record<Part, [number, number]> = { headlight: [318, 84], mirror: [266, 36], seat: [160, 104], guard: [262, 160], style: [244, 98] };

  return (
    <svg viewBox="0 0 420 250" className={className} role="img" aria-label="Motorcycle illustration">
      {/* ground shadow */}
      <ellipse cx={212} cy={234} rx={180} ry={7} fill="#000" opacity={0.45} />

      {/* headlight beam */}
      <AnimatePresence>
        {lightOn && (
          <motion.g key="beam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <path d="M330 82 L420 46 L420 128 Z" fill="#FFF1C9" opacity={0.22} />
            <path d="M330 82 L420 62 L420 106 Z" fill="#FFF7E0" opacity={0.3} />
          </motion.g>
        )}
      </AnimatePresence>

      <Wheel cx={104} />
      <Wheel cx={318} front />

      {/* rear fender + tail light */}
      <path d="M56 140 Q70 112 140 120 L140 128 Q88 124 66 146 Z" fill={paint} />
      <rect x={52} y={128} width={12} height={7} rx={2} fill="#E53935" />
      {b.style === 'stripes' && <path d="M80 121 L120 121 L120 125 L78 126 Z" fill={stripeA} />}

      {/* swingarm + shock */}
      <path d="M104 186 L196 168 L198 178 L106 192 Z" fill={C.frame} />
      <line x1={152} y1={122} x2={128} y2={170} stroke={C.chrome} strokeWidth={5} strokeLinecap="round" />
      <line x1={149} y1={128} x2={131} y2={164} stroke="#FF5C00" strokeWidth={8} strokeDasharray="2.5 2.5" />

      {/* frame */}
      <path d="M292 92 L178 112 L150 122 L72 124" fill="none" stroke={C.frame} strokeWidth={7} strokeLinejoin="round" />
      <line x1={290} y1={98} x2={256} y2={178} stroke={C.frame} strokeWidth={7} />

      {/* side panel */}
      <path d="M150 122 L200 116 L206 146 L160 150 Z" fill="#24272C" />
      <rect x={168} y={128} width={24} height={9} rx={2} fill={b.style === 'stripes' ? stripeA : '#3A3F46'} />

      {/* engine */}
      <path d="M180 142 h70 l12 22 v28 l-14 12 h-58 l-16 -16 z" fill={C.engine} />
      <rect x={206} y={112} width={42} height={36} rx={4} fill="#3A3F46" />
      {[118, 125, 132, 139].map((y) => <line key={y} x1={204} y1={y} x2={250} y2={y} stroke={C.fin} strokeWidth={2.4} />)}
      <circle cx={206} cy={176} r={12} fill="#3A3F46" stroke={C.steel} strokeWidth={2} />
      <circle cx={206} cy={176} r={4} fill={C.steel} />

      {/* exhaust */}
      <path d="M232 196 C210 214 160 214 130 206" fill="none" stroke={C.chrome} strokeWidth={6} strokeLinecap="round" />
      <path d="M62 194 l74 6 q8 1 8 8 q0 7 -8 7 l-74 -4 q-9 -1 -9 -9 q0 -9 9 -8 z" fill="#9AA0A8" />
      <path d="M62 196 l72 6" stroke="#C9CED4" strokeWidth={2} />

      {/* guard */}
      <AnimatePresence mode="popLayout">
        {b.guard === 'crash' && (
          <motion.g key="crash" {...pop} {...hot('guard')}>
            <path d="M262 120 C288 134 290 178 258 196" fill="none" stroke={C.chrome} strokeWidth={5.5} strokeLinecap="round" />
            <path d="M256 126 C276 140 278 172 252 188" fill="none" stroke={C.steel} strokeWidth={3} strokeLinecap="round" />
          </motion.g>
        )}
        {b.guard === 'sump' && (
          <motion.g key="sump" {...pop} {...hot('guard')}>
            <path d="M186 206 L252 206 L266 192 L270 196 L256 214 L188 214 Z" fill={C.steel} />
            {[200, 222, 244].map((x) => <circle key={x} cx={x} cy={210} r={1.8} fill={C.fin} />)}
          </motion.g>
        )}
      </AnimatePresence>

      {/* tank */}
      <g {...hot('style')}>
        <path d="M204 92 C214 76 266 74 288 90 L282 118 C256 124 226 122 204 116 Z" fill={paint} />
        {!matte && <path d="M216 86 C230 79 256 78 274 84 L272 88 C254 83 232 84 218 90 Z" fill="#FFFFFF" opacity={0.22} />}
        {b.style === 'stripes' && (
          <>
            <path d="M236 79 L249 78 L247 122 L234 122 Z" fill={stripeA} />
            <path d="M252 78 L258 78 L256 122 L250 122 Z" fill={stripeB} />
          </>
        )}
        {matte && <path d="M210 112 L280 112" stroke="#000" strokeOpacity={0.25} strokeWidth={2} />}
        <circle cx={226} cy={102} r={5} fill={C.chrome} />
      </g>

      {/* seat */}
      <AnimatePresence mode="popLayout">
        <motion.g key={`seat-${b.seat}`} {...pop} {...hot('seat')}>
          {b.seat === 'stock' && (
            <>
              <path d="M118 114 Q150 104 206 108 L206 118 Q160 121 118 124 Z" fill={C.seat} />
              <path d="M124 116 Q160 108 202 111" fill="none" stroke="#3A3F46" strokeWidth={1.2} strokeDasharray="3 2" />
            </>
          )}
          {b.seat === 'touring' && (
            <>
              <rect x={96} y={70} width={15} height={34} rx={6} fill={C.brown} />
              <line x1={104} y1={102} x2={110} y2={112} stroke={C.chrome} strokeWidth={3} />
              <path d="M106 104 Q126 94 152 100 L152 122 L108 124 Z" fill={C.brown} />
              <path d="M150 104 Q176 94 208 104 L208 120 L150 122 Z" fill={C.brown} />
              <path d="M156 106 Q178 99 204 106" fill="none" stroke="#C08A5A" strokeWidth={1.2} strokeDasharray="3 2" />
              <path d="M110 106 Q128 99 148 103" fill="none" stroke="#C08A5A" strokeWidth={1.2} strokeDasharray="3 2" />
            </>
          )}
          {b.seat === 'split' && (
            <>
              <path d="M100 116 Q108 92 140 94 L160 104 L160 120 L100 124 Z" fill={paint} />
              {b.style === 'stripes' && <path d="M112 100 Q124 95 140 96 L142 100 Q126 99 114 104 Z" fill={stripeA} />}
              <path d="M160 108 Q186 100 208 106 L208 118 L160 120 Z" fill={C.seat} />
              <path d="M164 110 Q186 104 204 108" fill="none" stroke="#FF5C00" strokeWidth={1.4} strokeDasharray="3 2" />
            </>
          )}
        </motion.g>
      </AnimatePresence>

      {/* fork + front fender */}
      <line x1={296} y1={86} x2={318} y2={186} stroke={C.chrome} strokeWidth={6} strokeLinecap="round" />
      <line x1={306} y1={132} x2={318} y2={186} stroke={C.steel} strokeWidth={8} strokeLinecap="round" />
      <path d="M284 152 Q318 128 352 152 L347 157 Q318 138 290 157 Z" fill={paint} />
      {b.style === 'stripes' && <path d="M308 140 L316 139 L318 145 L309 146 Z" fill={stripeA} />}

      {/* handlebar */}
      <line x1={292} y1={84} x2={290} y2={70} stroke={C.frame} strokeWidth={5} />
      <line x1={272} y1={64} x2={300} y2={72} stroke={C.frame} strokeWidth={5} strokeLinecap="round" />
      <line x1={272} y1={64} x2={281} y2={66.5} stroke="#3A3F46" strokeWidth={7} strokeLinecap="round" />

      {/* mirror */}
      <AnimatePresence mode="popLayout">
        <motion.g key={`mirror-${b.mirror}`} {...pop} {...hot('mirror')}>
          {b.mirror === 'stock' && (
            <>
              <line x1={284} y1={66} x2={270} y2={38} stroke={C.frame} strokeWidth={3} />
              <ellipse cx={266} cy={34} rx={11} ry={6.5} fill="#2A2D33" transform="rotate(-12 266 34)" />
              <ellipse cx={266} cy={34} rx={7} ry={3.5} fill={C.steel} transform="rotate(-12 266 34)" />
            </>
          )}
          {b.mirror === 'barend' && (
            <>
              <line x1={272} y1={64} x2={258} y2={70} stroke={C.frame} strokeWidth={3} />
              <circle cx={254} cy={71} r={7} fill="#2A2D33" />
              <circle cx={254} cy={71} r={4.2} fill={C.steel} />
            </>
          )}
          {b.mirror === 'round' && (
            <>
              <line x1={284} y1={66} x2={276} y2={30} stroke={C.chrome} strokeWidth={2.6} />
              <circle cx={276} cy={24} r={9} fill={C.chrome} />
              <circle cx={276} cy={24} r={6} fill="#5E656E" />
            </>
          )}
        </motion.g>
      </AnimatePresence>

      {/* headlight */}
      <AnimatePresence mode="popLayout">
        <motion.g key={`hl-${b.headlight}`} {...pop} {...hot('headlight')}>
          {b.headlight === 'stock' && (
            <>
              <path d="M302 72 l24 4 l3 18 l-22 3 z" fill="#2A2D33" />
              <path d="M314 76 l11 2 l2 13 l-10 2 z" fill={lightOn ? '#FFF6D6' : C.lens} />
            </>
          )}
          {b.headlight === 'projector' && (
            <>
              <circle cx={318} cy={84} r={15} fill="#1A1C20" />
              <circle cx={318} cy={84} r={11.5} fill="none" stroke={lightOn ? '#FFFFFF' : '#FF5C00'} strokeWidth={3} />
              <circle cx={318} cy={84} r={6} fill={lightOn ? '#FFF6D6' : C.lens} />
            </>
          )}
          {b.headlight === 'retro' && (
            <>
              <circle cx={318} cy={84} r={17} fill={C.chrome} />
              <circle cx={318} cy={84} r={13} fill={lightOn ? '#FFF6D6' : C.lens} />
              <path d="M310 78 q8 -6 16 0" fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.8} />
            </>
          )}
        </motion.g>
      </AnimatePresence>

      {/* tap targets / active marker */}
      {onPick && (Object.keys(spots) as Part[]).map((p) => (
        <g key={p} onClick={() => onPick(p)} style={{ cursor: 'pointer' }}>
          <circle cx={spots[p][0]} cy={spots[p][1]} r={16} fill="#000" opacity={0} />
          {active === p && (
            <motion.circle cx={spots[p][0]} cy={spots[p][1]} r={9} fill="none" stroke="#FF5C00" strokeWidth={2}
              initial={{ opacity: 0.9, r: 9 }} animate={{ opacity: [0.9, 0], r: [9, 22] }} transition={{ duration: 1.4, repeat: Infinity }} />
          )}
        </g>
      ))}
    </svg>
  );
}

/** Lighten (+) or darken (−) a hex colour. */
export function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}
