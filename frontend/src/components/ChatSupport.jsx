import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useChat } from '../context/ChatContext';
import { assetUrl } from '../utils/assetUrl';
import { CHAT_WELCOME, QUICK_QUESTIONS, replyTo } from './chatContent';
import './ChatSupport.css';

const REPLY_DELAY = 450;

// The help chat (al-chat-*): the button in the corner and the chat box. The answers are ready-made (chatContent.js).
export default function ChatSupport() {
  const { open, openChat, closeChat, openerRef } = useChat();
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const wasOpen = useRef(false);
  const timers = useRef([]);

  useEffect(() => {
    if (open) {
      setMessages((list) => (list.length ? list : [{ text: CHAT_WELCOME }]));
      inputRef.current.focus();
    } else if (wasOpen.current) openerRef.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open, openerRef]);

  useEffect(() => { logRef.current.scrollTop = logRef.current.scrollHeight; }, [messages]);

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  const send = (text) => {
    setMessages((list) => [...list, { text, mine: true }]);
    timers.current.push(setTimeout(() => setMessages((list) => [...list, { text: replyTo(text) }]), REPLY_DELAY));
  };
  const submit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    send(text);
    setDraft('');
  };

  return (
    <>
      <button type="button" className="al-btn" id="al-chat-launch" hidden={open} onClick={openChat}><img className="al-chat-face" src={assetUrl('images/chatbot.webp')} width="46" height="46" alt="" />Ask a question</button>
      <div id="al-chat-box" role="dialog" aria-labelledby="al-chat-title" hidden={!open} onKeyDown={(e) => { if (e.key === 'Escape') closeChat(); }}>
        <div className="al-chat-bar">
          <div className="al-chat-who"><img className="al-chat-avatar" src={assetUrl('images/chatbot.webp')} width="44" height="44" alt="" /><div><b id="al-chat-title">Agros Legacy chat</b><small>Demo with ready answers</small></div></div>
          <button type="button" aria-label="Close chat" onClick={closeChat}><Icon name="x" /></button>
        </div>
        <div id="al-chat-log" role="log" ref={logRef}>{messages.map(({ text, mine }, i) => <p key={i} className={mine ? 'al-is-me' : undefined}>{text}</p>)}</div>
        <div id="al-chat-quick">
          {messages.length === 1 && QUICK_QUESTIONS.map((question) => <button key={question} type="button" onClick={() => { send(question); inputRef.current.focus(); }}>{question}</button>)}
        </div>
        <form id="al-chat-form" onSubmit={submit}>
          <label htmlFor="al-chat-msg">Your question</label>
          <input id="al-chat-msg" autoComplete="off" maxLength={300} value={draft} onChange={(e) => setDraft(e.target.value)} ref={inputRef} />
          <button type="submit" className="al-btn">Send</button>
        </form>
      </div>
    </>
  );
}
