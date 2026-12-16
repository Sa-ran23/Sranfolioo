import React from 'react';
import { SakuraPetalSvg } from '../ui/AnimeMotifs';

interface SakuraBreezeProps {
  boosted?: boolean;
}

const AMBIENT_PETALS = [
  { left: '8%', delay: '0s', duration: '18s', size: 'w-3.5 h-3.5' },
  { left: '24%', delay: '4s', duration: '21s', size: 'w-3 h-3' },
  { left: '48%', delay: '8s', duration: '19s', size: 'w-4 h-4' },
  { left: '72%', delay: '2s', duration: '22s', size: 'w-3 h-3' },
  { left: '89%', delay: '6s', duration: '17s', size: 'w-3.5 h-3.5' },
];

const BOOSTED_PETALS = [
  { left: '14%', delay: '0.5s', duration: '11s', size: 'w-4 h-4' },
  { left: '34%', delay: '1.2s', duration: '12s', size: 'w-3.5 h-3.5' },
  { left: '58%', delay: '0.2s', duration: '10s', size: 'w-4 h-4' },
  { left: '66%', delay: '2.1s', duration: '13s', size: 'w-3 h-3' },
  { left: '82%', delay: '1.5s', duration: '11.5s', size: 'w-4 h-4' },
  { left: '93%', delay: '0.8s', duration: '12.5s', size: 'w-3.5 h-3.5' },
];

export const SakuraBreeze: React.FC<SakuraBreezeProps> = ({ boosted = false }) => {
  const petals = boosted ? [...AMBIENT_PETALS, ...BOOSTED_PETALS] : AMBIENT_PETALS;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p, idx) => (
        <div
          key={`${idx}-${p.left}`}
          className="animate-petal absolute -top-8 opacity-0"
          style={
            {
              left: p.left,
              '--petal-delay': p.delay,
              '--petal-duration': p.duration,
            } as React.CSSProperties
          }
        >
          <SakuraPetalSvg className={p.size} />
        </div>
      ))}
    </div>
  );
};
