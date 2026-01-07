/**
 * Main App Component
 * 
 * Orchestrates all wallet features using Frost SDK.
 */

import React from 'react';
import { useIsConnected } from '@rialo/frost';
import { WalletList } from './WalletList';
import { AccountDisplay } from './AccountDisplay';
import { ConnectionStatus } from './ConnectionStatus';
import { DisconnectButton } from './DisconnectButton';

export function App() {
  const isConnected = useIsConnected();

  return (
    <div id="app" className="app-container">
      {/* Header */}
      <header>
        <img src="icons/icon48.png" alt="Rialo" className="logo-small" />
        <span className="brand-name">Rialo</span>
      </header>

      {/* Main Content */}
      <main id="main-content">
        {!isConnected ? (
          <>
            <div className="hero-logo-container">
              <img src="icons/icon128.png" alt="Rialo Logo" className="hero-logo" />
            </div>

            <h2>Welcome to Rialo</h2>
            <p className="subtitle">
              Connect your wallet to access the decentralized web with real Frost SDK integration.
            </p>

            <WalletList />
          </>
        ) : (
          <>
            <ConnectionStatus />
            <AccountDisplay />
            <DisconnectButton />
          </>
        )}
      </main>

      {/* Footer */}
      <footer>
        <p className="version">Version 1.0.0 • Frost SDK</p>
      </footer>
    </div>
  );
}
