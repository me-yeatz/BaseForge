// Lightweight client-side routing without a full page reload.
// The canonical app path intentionally avoids "/app" because Vite's dev
// server on case-insensitive filesystems resolves "/app" to App.tsx and
// serves it as JavaScript instead of index.html.
export const APP_ROUTE = '/workspace';

const NAVIGATE_EVENT = 'baseforge:navigate';

export const navigate = (to: string): void => {
  if (window.location.pathname !== to) {
    window.history.pushState({}, '', to);
    window.scrollTo(0, 0);
  }
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
};

export const isLandingPath = (pathname: string): boolean =>
  pathname === '/' || pathname === '/landing' || pathname === '/index.html';

export const subscribeToRoute = (listener: () => void): (() => void) => {
  window.addEventListener('popstate', listener);
  window.addEventListener(NAVIGATE_EVENT, listener);
  return () => {
    window.removeEventListener('popstate', listener);
    window.removeEventListener(NAVIGATE_EVENT, listener);
  };
};
