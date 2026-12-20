// Ensure window.fetch is writable and configurable even in sandboxed environments
(function() {
  if (typeof window !== 'undefined') {
    try {
      const descriptor = Object.getOwnPropertyDescriptor(window, 'fetch');
      if (descriptor && !descriptor.writable && !descriptor.set) {
        let currentFetch = window.fetch ? window.fetch.bind(window) : undefined;
        Object.defineProperty(window, 'fetch', {
          get() {
            return currentFetch;
          },
          set(newFetch) {
            currentFetch = newFetch;
          },
          configurable: true,
          enumerable: true
        });
      }
    } catch (e) {
      console.warn('Fetch descriptor adjustment skipped:', e);
    }
  }
})();

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { LanguageProvider } from './LanguageContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);

