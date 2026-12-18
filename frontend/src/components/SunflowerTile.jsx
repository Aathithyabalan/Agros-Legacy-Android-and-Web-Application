import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { createSunflower } from '../utils/sunflower';

const START = 214;
const YEAR = 365;

// "One day of practice, one seed": a slider that grows a sunflower. Its styles are in ProgressSection.css (al-prog-*).
export default function SunflowerTile() {
  const [days, setDays] = useState(START);
  const daysRef = useRef(START);
  const canvasRef = useRef(null);
  const flowerRef = useRef(null);
  const still = useReducedMotion();

  useEffect(() => {
    const flower = createSunflower(canvasRef.current, daysRef.current, still);
    flowerRef.current = flower;
    return () => flower.destroy();
  }, [still]);

  const change = (e) => {
    const next = Number(e.target.value);
    daysRef.current = next;
    setDays(next);
    flowerRef.current.setDays(next);
  };
  const percent = Math.round(((days - 1) / (YEAR - 1)) * 100);

  return (
    <div className="al-prog-tile al-prog-seed">
      <div>
        <span className="al-prog-tag"><Icon name="leaf" />Daily practice</span>
        <h3>One day of practice, <em>one seed</em></h3>
        <p>Your sunflower grows every day you practise. Move the slider to try it.</p>
        <div className="al-prog-day"><label htmlFor="al-prog-days">Days practised</label><output htmlFor="al-prog-days">{days}</output></div>
        <input type="range" id="al-prog-days" className={`al-pct-${percent}`} min="1" max={YEAR} value={days} onChange={change} />
      </div>
      <canvas ref={canvasRef} role="img" aria-label="A sunflower with one seed for each day practised" />
    </div>
  );
}
