/**
 * Popup Entry Point
 * 
 * Initializes React app with Frost SDK provider.
 */

import React from 'react';
import { createRoot } from 'react-dom/client';
import { FrostProvider } from '@rialo/frost';
import { frostConfig } from './config/frost';
import { App } from './components/App';

// Get root element
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

// Create React root and render app
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <FrostProvider config={frostConfig}>
      <App />
    </FrostProvider>
  </React.StrictMode>
);
