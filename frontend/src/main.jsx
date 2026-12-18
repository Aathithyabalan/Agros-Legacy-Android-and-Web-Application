import React from 'react';
import ReactDOM from 'react-dom/client';
// The shared styles come first, so that every component's own stylesheet can refine them
import './styles/theme.css';
import './index.css';
import './styles/utilities.css';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
