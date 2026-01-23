
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import LandingPage from './components/LandingPage';

// Simple routing based on URL path
const path = window.location.pathname;

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    {path === '/' || path === '/landing' ? <LandingPage /> : <App />}
  </React.StrictMode>
);
