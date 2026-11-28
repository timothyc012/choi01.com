import React from 'react';
import { createRoot } from 'react-dom/client';
import { GuestCanvasPage } from './GuestCanvasPage';
import { OxideCanvasPage } from './OxideCanvasPage';

if (import.meta.env.DEV) {
  void import('react-grab');
  void import('react-scan').then(({ scan }) => scan({ enabled: true }));
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {window.location.pathname.startsWith('/canvas-classic') ? <ClassicCanvas /> : <OxideCanvasPage />}
  </React.StrictMode>,
);

function ClassicCanvas() {
  // Loaded only on the rollback page so the public Oxide host does not ship the old renderer.
  void import('chois-canvas/style.css');
  void import('./guest-canvas.css');
  return <GuestCanvasPage />;
}
