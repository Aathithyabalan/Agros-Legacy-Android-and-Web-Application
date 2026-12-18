import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { colorMixFallback } from './build/colorMixFallback.js';

// Content Security Policy of the built site, written into index.html at build time, so it works on any static host. The dev
// server is left alone (its hot reload needs inline code). Every outside source listed here is one the site really uses.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const cspPlugin = () => ({
  name: 'al-content-security-policy',
  apply: 'build',
  transformIndexHtml: (html) => html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
});

export default defineConfig(({ mode }) => ({
  plugins: [react(), cspPlugin()],
  // Older Chrome (Windows 7 stops at Chrome 109) does not know color-mix(): every use gets a plain fallback line first
  css: { postcss: { plugins: [colorMixFallback()] } },
  build: {
    target: ['chrome107', 'edge107', 'firefox104', 'safari15'],
    sourcemap: false,
  },
  // The public build drops debug logging and debugger statements; console.error and console.warn stay
  esbuild: mode === 'production' ? { legalComments: 'none', drop: ['debugger'], pure: ['console.log', 'console.info', 'console.debug'] } : {},
  server: { port: 3011, strictPort: true, open: true },
  preview: { port: 3011, strictPort: true },
}));
