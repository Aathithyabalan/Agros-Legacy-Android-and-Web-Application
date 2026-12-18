import { useEffect, useState } from 'react';

// iPhones have no full screen for pages: the test then runs without it
export const canFullscreen = () => !!document.documentElement.requestFullscreen && document.fullscreenEnabled;

// Browsers allow this only straight after a press, and may still refuse
export const enterFullscreen = () => {
  if (canFullscreen() && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
};
export const leaveFullscreen = () => {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
};

// Whether the page is in full screen now. onExit is called each time it is left.
export function useFullscreen(onExit) {
  const [full, setFull] = useState(() => !!document.fullscreenElement);
  useEffect(() => {
    const onChange = () => {
      setFull(!!document.fullscreenElement);
      if (!document.fullscreenElement) onExit();
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, [onExit]);
  return full;
}
