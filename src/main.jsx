import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.css';

// Solo un medio a la vez: al empezar uno, se pausan los demás.
document.addEventListener(
  'play',
  (e) => {
    document.querySelectorAll('video, audio').forEach((m) => {
      if (m !== e.target && !m.paused) m.pause();
    });
  },
  true,
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
