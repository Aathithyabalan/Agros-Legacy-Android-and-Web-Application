import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

// Opens and closes the help chat (components/ChatSupport.jsx). The button that opened it gets the focus back on closing.
const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openerRef = useRef(null);
  const openChat = useCallback((event) => {
    openerRef.current = event.currentTarget;
    setOpen(true);
  }, []);
  const closeChat = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, openChat, closeChat, openerRef }), [open, openChat, closeChat]);
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export const useChat = () => useContext(ChatContext);
