import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

// The pop-up window (components/ContentViewer.jsx) and what is open in it. Any component can open it:
//   openFile('video', 0)   a folder, video or picture from the study material
//   openArticle(2)         an article
//   openBuy(1, 'series')   the payment window of an exam ('series' or 'course')
const ViewerContext = createContext(null);

export function ViewerProvider({ children }) {
  const [view, setView] = useState(null);
  const openFile = useCallback((kind, index) => setView({ type: 'file', kind, index }), []);
  const openArticle = useCallback((index) => setView({ type: 'article', index }), []);
  const openBuy = useCallback((index, plan) => setView({ type: 'buy', index, plan }), []);
  const close = useCallback(() => setView(null), []);
  const value = useMemo(() => ({ view, openFile, openArticle, openBuy, close }), [view, openFile, openArticle, openBuy, close]);
  return <ViewerContext.Provider value={value}>{children}</ViewerContext.Provider>;
}

export const useViewer = () => useContext(ViewerContext);
