import React from 'react';
import './Bloom.css';

// Where each seed of the flower head sits: a spiral, as on a real sunflower
const SEEDS = Array.from({ length: 34 }, (_, i) => {
  const far = 2.9 * Math.sqrt(i + 0.5);
  const turn = i * 2.39996;
  return [60 + far * Math.cos(turn), 46 + far * Math.sin(turn)];
});

// A sunflower: two rings of petals round a head full of seeds
export const Flower = () => (
  <g className="al-bloom-flower">
    {[0, 1].map((ring) => (
      <g key={ring} className={ring ? 'al-bloom-front' : 'al-bloom-back'}>
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i} transform={`rotate(${(i * 360) / 14 + ring * 13} 60 46)`}>
            <path className="al-bloom-petal" d={ring ? 'M60 36c-8-7-7-19 0-25 7 6 8 18 0 25Z' : 'M60 36c-9-9-8-24 0-32 8 8 9 23 0 32Z'} />
          </g>
        ))}
      </g>
    ))}
    <circle className="al-bloom-head" cx="60" cy="46" r="20" />
    {SEEDS.map(([x, y], i) => <circle key={i} className="al-bloom-seed" cx={x} cy={y} r="1.6" />)}
  </g>
);

// A seed falls, sprouts, puts out leaves and flowers (al-bloom-*). --al-k on a parent makes it quicker.
export default function Bloom() {
  return (
    <svg className="al-bloom" viewBox="-20 -16 160 176" aria-hidden="true">
      <circle className="al-bloom-glow" cx="60" cy="46" r="58" />
      <g className="al-bloom-plant">
        <path className="al-bloom-stem" d="M60 140C52 116 70 90 60 50" pathLength="100" />
        <path className="al-bloom-leaf" d="M60 112c-20 6-36-2-42-18 20-6 36 0 42 18Z" />
        <path className="al-bloom-leaf" d="M62 92c18 4 34-5 38-22-19-4-33 4-38 22Z" />
        <Flower />
      </g>
      <ellipse className="al-bloom-drop" cx="60" cy="140" rx="5" ry="7" />
      <path className="al-bloom-soil" d="M16 150c6-16 82-16 88 0Z" />
      {[[10, 30], [108, 18], [116, 66], [4, 74], [96, -4], [22, -2]].map(([x, y]) => <path key={x} className="al-bloom-spark" d={`M${x} ${y - 6}l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8Z`} />)}
    </svg>
  );
}
