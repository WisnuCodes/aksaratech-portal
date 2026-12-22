import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './details.css'
import './accessibility.css'
import './buttons.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch(error => console.warn("Offline fallback unavailable", error));
  window.addEventListener("vite:preloadError", event => {
    if (navigator.onLine) return;
    event.preventDefault();
    window.location.reload();
  });
}
