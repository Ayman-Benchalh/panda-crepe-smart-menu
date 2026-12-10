import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { catalog } from './data/catalog';
import './styles.css';

function Root() {
  const [refresh, setRefresh] = useState<(() => void) | undefined>();
  useEffect(() => {
    if (import.meta.env.PROD && 'serviceWorker' in navigator) registerUpdate(setRefresh);
  }, []);
  return <App catalog={catalog} refresh={refresh}/>;
}

let registered = false;
function registerUpdate(show: (refresh: () => void) => void) {
  if (registered) return;
  registered = true;
  let refreshing = false;
  void navigator.serviceWorker.register('/sw.js').then(registration => {
    const showWaiting = () => {
      if (!registration.waiting || !navigator.serviceWorker.controller) return;
      show(() => () => {
        refreshing = true;
        registration.waiting?.postMessage({ type: 'activate-update' });
      });
    };
    showWaiting();
    const check = () => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        void registration.update().catch(() => {});
      }
    };
    window.addEventListener('online', check);
    document.addEventListener('visibilitychange', check);
    registration.addEventListener('updatefound', () => {
      registration.installing?.addEventListener('statechange', showWaiting);
    });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) location.reload();
    });
  }).catch(() => {});
}

createRoot(document.getElementById('root')!).render(<Root/>);
