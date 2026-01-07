/**
 * Account Display Component
 * 
 * Shows REAL account information from connected wallet.
 * Uses Frost hooks to get actual account data.
 */

import React from 'react';
import { useActiveAccount, useIsConnected } from '@rialo/frost';

export function AccountDisplay() {
  const isConnected = useIsConnected();
  const activeAccount = useActiveAccount();

  if (!isConnected || !activeAccount) {
    return (
      <div className="card" style={{ marginTop: '0.5rem' }}>
        <p className="subtitle" style={{ textAlign: 'center', color: '#9ca3af' }}>
          Not connected to any wallet
        </p>
      </div>
    );
  }

  // Format address for display (first 8 and last 6 characters)
  const formatAddress = (address: string) => {
    if (address.length <= 14) return address;
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  };

  return (
    <div className="card" style={{ marginTop: '0.5rem' }}>
      <div className="status-badge" style={{ marginBottom: '1rem' }}>
        <svg
          style={{ marginRight: '4px' }}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
        <span>Connected</span>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <div className="label">WALLET ADDRESS</div>
        <div className="value" style={{ fontSize: '0.875rem' }}>
          {formatAddress(activeAccount.address)}
        </div>
        <button
          onClick={() => navigator.clipboard.writeText(activeAccount.address)}
          className="btn btn-outline"
          style={{ marginTop: '0.5rem', padding: '0.5rem', fontSize: '0.75rem' }}
        >
          📋 Copy Full Address
        </button>
      </div>

      <div>
        <div className="label">PUBLIC KEY</div>
        <div className="value" style={{ fontSize: '0.75rem', wordBreak: 'break-all' }}>
          {activeAccount.publicKey.slice(0, 16).toString()}...
        </div>
      </div>
    </div>
  );
}
