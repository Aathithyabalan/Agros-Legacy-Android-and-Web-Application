import React from 'react';
import './DevicePreview.css';

// The sizes that every screen of a test is checked at
export const DEVICES = [
  { id: 'phone', name: 'Phone', width: 390, height: 780 },
  { id: 'small-phone', name: 'Small phone', width: 360, height: 640 },
  { id: 'tablet', name: 'Tablet', width: 768, height: 900 },
];

// A page of this site, live and ready to use, inside phones and a tablet (al-device-*). Each frame is a real small
// window, so the page shows exactly what a device of that size shows. Full screen is off in it: a test would otherwise
// leave its frame and fill the monitor. Made for the question console of the admin:
//   <DevicePreview src={examTryLink(id)} />
//   devices   the ones to show, all by default, e.g. DEVICES.filter(({ id }) => id === 'phone')
export default function DevicePreview({ src, devices = DEVICES }) {
  return (
    <div className="al-device">
      {devices.map(({ id, name, width, height }) => (
        <figure key={id}>
          <figcaption>{name} <span>({width} × {height})</span></figcaption>
          <iframe className="al-device-frame" aria-label={name} width={width} height={height} src={src} allow="fullscreen 'none'" />
        </figure>
      ))}
    </div>
  );
}
