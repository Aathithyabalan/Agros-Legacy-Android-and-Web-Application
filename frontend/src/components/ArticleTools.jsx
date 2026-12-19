import React, { useEffect, useState } from 'react';

// The line of tools over an article (al-read-*): listen, text size and sharing
export default function ArticleTools({ title, words, big, onBig }) {
  const [speaking, setSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);
  const voice = typeof window !== 'undefined' && 'speechSynthesis' in window;
  // The voice stops when the page is left
  useEffect(() => () => { window.speechSynthesis?.cancel(); }, []);

  const listen = () => {
    window.speechSynthesis.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const say = new SpeechSynthesisUtterance(words);
    say.lang = 'en-IN';
    say.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(say);
    setSpeaking(true);
  };
  const share = `https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`;
  const copy = () => navigator.clipboard?.writeText(window.location.href).then(() => setCopied(true));

  return (
    <div className="al-read-tools">
      {voice && <button type="button" aria-pressed={speaking} onClick={listen}>{speaking ? '■ Stop' : '▶ Listen'}</button>}
      <button type="button" aria-pressed={big} onClick={() => onBig(!big)}>{big ? 'A− Smaller text' : 'A+ Larger text'}</button>
      <a href={share} target="_blank" rel="noopener">Share on WhatsApp</a>
      <button type="button" onClick={copy}>{copied ? 'Link copied ✓' : 'Copy link'}</button>
    </div>
  );
}
