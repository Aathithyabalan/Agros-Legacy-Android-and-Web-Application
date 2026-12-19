import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import './SectionMenu.css';

// All sections of a test in one button with a list (al-part-*), for phones, where the tabs have no room.
// The button says how many sections there are, so that nobody misses the others.
//   sections  [{ id, name, tone, answered, count, time, over }]; time: what the section has left, if it has its own time;
//             over: it has none left and cannot be opened
//   ending    the time of the open section is nearly over
export default function SectionMenu({ sections, current, onPick, ending }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const buttonRef = useRef(null);
  const place = sections.findIndex((s) => s.id === current);
  const now = sections[place];

  // A press outside or Escape closes the list
  useEffect(() => {
    if (!open) return undefined;
    const onPress = (e) => { if (!boxRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current.focus();
    };
    document.addEventListener('pointerdown', onPress);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPress);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (id) => {
    setOpen(false);
    buttonRef.current.focus();
    onPick(id);
  };

  return (
    <nav className="al-part" aria-label="Sections" ref={boxRef}>
      <button type="button" className={`al-part-now al-tone-${now.tone}`} ref={buttonRef} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span><small>Section {place + 1} of {sections.length}</small><b>{now.name}</b></span>{now.time && <em className={ending ? 'al-part-ending' : undefined} role="timer"><Icon name="timer" />{now.time}</em>}<Icon name="caret-right" />
      </button>
      {open && (
        <ul className="al-part-list">
          {sections.map((section) => {
            const { id, name, tone, answered, count, time, over } = section;
            return (
              <li key={id}>
                <button type="button" className={`al-tone-${tone}`} disabled={over} aria-current={id === current ? 'true' : undefined} onClick={() => pick(id)}>
                  <b>{name}</b><span>{answered == null ? `${count} questions` : `${answered}/${count}${time ? '' : ' answered'}`}</span>{time && <em><Icon name={over ? 'check-circle' : 'timer'} />{over ? 'Time over' : time}</em>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
}
