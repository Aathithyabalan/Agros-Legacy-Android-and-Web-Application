import React, { useRef, useState } from 'react';
import Icon from './Icon';
import { clockText } from '../utils/practiceScore';
import './VideoPlayer.css';

// A video with our own buttons (al-video-*), never the browser's. It starts by itself, so it starts without sound.
export default function VideoPlayer({ src, poster }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  // Browsers may refuse to play; the button then still says Play
  const toggle = () => {
    if (ref.current.paused) ref.current.play().catch(() => {});
    else ref.current.pause();
  };
  const seek = (e) => {
    const next = Number(e.target.value);
    ref.current.currentTime = next;
    setTime(next);
  };
  const readLength = (e) => setLength(Number.isFinite(e.target.duration) ? e.target.duration : 0);

  return (
    <div className="al-video">
      <video
        ref={ref} src={src} poster={poster} autoPlay muted={muted} playsInline onClick={toggle}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onLoadedMetadata={readLength} onDurationChange={readLength} onTimeUpdate={(e) => setTime(e.target.currentTime)}
      />
      <div className="al-video-bar">
        <button type="button" className="al-video-play" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}><Icon name={playing ? 'pause' : 'play'} /></button>
        <input type="range" className={`al-video-seek al-pct-${length ? Math.min(100, Math.round((time / length) * 100)) : 0}`} aria-label="Place in the video" min="0" max={length || 1} step="0.1" value={time} disabled={!length} onChange={seek} />
        <span>{clockText(Math.floor(time))} / {clockText(Math.floor(length))}</span>
        <button type="button" className="al-video-sound" aria-pressed={!muted} onClick={() => setMuted(!muted)}>{muted ? 'Sound off' : 'Sound on'}</button>
      </div>
    </div>
  );
}
