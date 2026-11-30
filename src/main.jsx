import React from 'react';
import ReactDOM from 'react-dom/client';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './index.css';
import App from './App';

// Smooth scroll is motion, so people who ask for reduced motion keep native scroll.
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  new Lenis({ autoRaf: true, anchors: true });
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
