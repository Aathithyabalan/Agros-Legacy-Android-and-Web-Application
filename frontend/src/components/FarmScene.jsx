import React, { useEffect, useRef, useState } from 'react';
import './FarmScene.css';

const STOPS = 8; // how many places the tractor stops at, from an empty form to a full one
const SPOKES = [0, 45, 90, 135];
const TREADS = Array.from({ length: 16 }, (_, i) => i * 22.5);

const Wheel = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="al-farm-wheel">
      <circle className="al-farm-tyre" r={r} />
      {TREADS.map((a) => <path key={a} className="al-farm-tread" d={`M-2 ${-r - 2}h5l-2 7h-5Z`} transform={`rotate(${a})`} />)}
      <circle className="al-farm-rim" r={r * 0.56} />
      {SPOKES.map((a) => <path key={a} className="al-farm-spoke" d={`M${-r * 0.5} 0H${r * 0.5}`} transform={`rotate(${a})`} />)}
      <circle className="al-farm-hub" r={r * 0.17} />
    </g>
  </g>
);

const Tree = ({ x, y, size }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path className="al-farm-trunk" d="M-3 0L-1.5-20H1.5L3 0Z" />
    <path className="al-farm-crown" d="M-18-24a13 13 0 0 1 6-22a15 15 0 0 1 25 1a12 12 0 0 1 4 22Q0-14-18-24Z" />
  </g>
);

// A morning on the farm (al-farm-*), shown on phones instead of the plant. As the form is filled, the sun climbs, the
// tractor ploughs across and seedlings come up behind it. Its wheels turn while you type, and a tap starts it up.
export default function FarmScene({ grown }) {
  const level = Math.round(grown * STOPS);
  const [driving, setDriving] = useState(false);
  const [cheer, setCheer] = useState(false);
  const stopRef = useRef(0);
  const cheerRef = useRef(0);

  const drive = (ms) => {
    setDriving(true);
    clearTimeout(stopRef.current);
    stopRef.current = setTimeout(() => setDriving(false), ms);
  };
  const tap = () => {
    drive(1800);
    setCheer(true);
    clearTimeout(cheerRef.current);
    cheerRef.current = setTimeout(() => setCheer(false), 1800);
  };

  useEffect(() => { drive(1500); }, [level]);
  useEffect(() => {
    const typed = () => drive(700);
    document.addEventListener('input', typed);
    return () => {
      document.removeEventListener('input', typed);
      clearTimeout(stopRef.current);
      clearTimeout(cheerRef.current);
    };
  }, []);

  const name = `al-farm al-farm-at-${level}${driving ? ' al-is-driving' : ''}${cheer ? ' al-is-cheering' : ''}`;
  return (
    <button type="button" className={name} aria-label="Start the tractor" onClick={tap}>
      <svg viewBox="0 0 360 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path className="al-farm-sky" d="M0 0H360V360H0Z" />

        <g className="al-farm-sun">
          <circle className="al-farm-halo" cx="272" cy="132" r="50" />
          <circle className="al-farm-halo" cx="272" cy="132" r="37" />
          <circle className="al-farm-disc" cx="272" cy="132" r="25" />
        </g>

        <path className="al-farm-cloud" d="M40 104a12 12 0 0 1 17-11a18 18 0 0 1 34 3a11 11 0 0 1 2 22H48a10 10 0 0 1-8-14Z" />
        <path className="al-farm-cloud al-farm-cloud-far" d="M190 74a9 9 0 0 1 13-8a13 13 0 0 1 25 2a8 8 0 0 1 2 16h-34a7 7 0 0 1-6-10Z" />
        <g className="al-farm-birds">
          <path className="al-farm-bird" d="M120 130q6-7 11 0q5-7 11 0" />
          <path className="al-farm-bird" d="M150 114q4-5 8 0q4-5 8 0" />
        </g>

        <path className="al-farm-mount" d="M0 214L62 158L112 202L176 150L252 212L306 172L360 210V260H0Z" />
        <path className="al-farm-hill" d="M0 224C60 188 122 196 184 220C240 192 304 194 360 214V280H0Z" />

        <g transform="translate(62 232)">
          <path className="al-farm-wall" d="M-22 0V-22H22V0Z" />
          <path className="al-farm-roof" d="M-28-20L0-40L28-20Z" />
          <path className="al-farm-door" d="M-6 0V-14H6V0Z" />
        </g>
        <Tree x={24} y={234} size={1.1} />
        <Tree x={100} y={232} size={0.75} />
        <Tree x={318} y={236} size={1.25} />
        <Tree x={346} y={232} size={0.85} />

        <path className="al-farm-grass" d="M0 234C100 220 250 220 360 232V360H0Z" />
        <path className="al-farm-rows" d="M178 232L40 272M188 232L130 272M198 232L230 272M208 232L330 272" />
        <path className="al-farm-soil" d="M0 270C110 258 250 260 360 268V360H0Z" />
        <path className="al-farm-furrows" d="M0 292Q180 280 360 290M0 318Q180 308 360 316M0 346Q180 338 360 344" />

        <g transform="translate(40 320)">
          <g className="al-farm-drive">
            <g className="al-farm-dust">
              {[[-30, -4, 8], [-42, -12, 6], [-20, -2, 5]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}
            </g>
            <path className="al-farm-plough" d="M14-24H-22M-22-26V-8M-8-26V-8M-22-8q-2 10 8 12M-8-8q-2 10 8 12" />
            <g className="al-farm-body">
              <g className="al-farm-smoke">
                {[0, 1, 2, 3].map((i) => <circle key={i} cx="92" cy="-92" r="6" />)}
              </g>
              <path className="al-farm-pipe" d="M92-52V-86" />
              <path className="al-farm-seat" d="M22-62V-78" />
              <path className="al-farm-farmer" d="M28-58Q28-82 40-82Q51-82 52-60Z" />
              <path className="al-farm-arm" d="M44-72L62-64" />
              <circle className="al-farm-face" cx="41" cy="-90" r="8" />
              <path className="al-farm-turban" d="M32-92q1-11 10-11q9 0 9 10q-10-4-19 1Z" />
              <path className="al-farm-wheelbar" d="M66-56L60-70M54-72L68-68" />
              <path className="al-farm-hood" d="M54-58H112Q124-58 124-46V-28H54Z" />
              <path className="al-farm-stripe" d="M60-46H118" />
              <path className="al-farm-grill" d="M116-52V-34M110-52V-34" />
              <path className="al-farm-chassis" d="M30-34H118V-22H30Z" />
              <circle className="al-farm-lamp" cx="124" cy="-50" r="4" />
              <path className="al-farm-guard" d="M-2-34Q0-70 34-70Q64-70 70-36L60-34Q56-60 34-60Q12-60 9-32Z" />
            </g>
            <Wheel x={34} y={-28} r={29} />
            <Wheel x={108} y={-15} r={16} />
          </g>
        </g>

        {Array.from({ length: STOPS }, (_, i) => (
          <g key={i} transform={`translate(${22 + i * 24} ${346 - (i % 2) * 3})`}>
            <path className={i < level ? 'al-farm-sprout al-is-up' : 'al-farm-sprout'} d="M0 0V-10M0-7Q-9-8-10-17Q-1-16 0-7M0-9Q8-11 10-20Q1-19 0-9" />
          </g>
        ))}
      </svg>
    </button>
  );
}
