import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

// The pop-up window (components/ContentViewer.jsx) and what is open in it. Any component can open it:
//   openFile('video', 0)   a folder, video or picture from the study material
const ViewerContext = createContext(null);

export function ViewerProvider({ children }) {
  const [view, setView] = useState(null);
  const openFile = useCallback((kind, index) => setView({ type: 'file', kind, index }), []);
  const close = useCallback(() => setView(null), []);
  const value = useMemo(() => ({ view, openFile, close }), [view, openFile, close]);
  return <ViewerContext.Provider value={value}>{children}</ViewerContext.Provider>;
}

export const useViewer = () => useContext(ViewerContext);
