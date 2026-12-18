import React from 'react';

// One icon of the sprite (IconSprite.jsx), e.g. <Icon name="caret-left" />. Decorative: the button or link around it has the name.
export default function Icon({ name, className }) {
  return (
    <svg className={className ? `al-icon ${className}` : 'al-icon'} aria-hidden="true">
      <use href={`#al-i-${name}`} />
    </svg>
  );
}
