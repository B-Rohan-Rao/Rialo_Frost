/**
 * Wallet List Component
 * 
 * Displays discovered wallets and allows connection.
 * Uses Frost hooks for REAL wallet detection.
 */

import React from 'react';
import { useWallets, useWalletsReady, useActiveWallet, useConnectWallet } from '@rialo/frost';

export function WalletList() {
  const wallets = useWallets();
  const walletsReady = useWalletsReady();
  const activeWallet = useActiveWallet();

  const { mutate: connect, isPending, isError, error } = useConnectWallet({
    onSuccess: (result) => {
      console.log('✅ Connected to wallet:', result.walletName);
      console.log('📍 Address:', result.accountAddress);
    },
    onError: (err) => {
      console.error('❌ Connection failed:', err.message);
    },
  });

  const handleConnect = (walletName: string) => {
    connect({ walletName });
  };

  return (
    <div className="card" style={{ marginTop: '0.5rem' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.75rem' }}>
        Available Wallets
      </h3>

      {!walletsReady && (
        <p className="subtitle" style={{ marginBottom: '0.5rem' }}>
          🔍 Scanning for wallets...
        </p>
      )}

      {walletsReady && wallets.length === 0 && (
        <div style={{ padding: '1rem', backgroundColor: '#fef9c3', borderRadius: '8px', border: '1px solid #facc15' }}>
          <p style={{ fontSize: '0.875rem', color: '#854d0e' }}>
            ⚠️ No wallets found. Please install a Rialo-compatible wallet extension.
          </p>
        </div>
      )}

      {walletsReady && wallets.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {wallets.map((wallet) => (
            <button
              key={wallet.name}
              onClick={() => handleConnect(wallet.name)}
              disabled={isPending}
              className={`btn ${activeWallet?.name === wallet.name ? 'btn-primary' : 'btn-outline'}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem',
                justifyContent: 'flex-start',
              }}
            >
              {wallet.icon && (
                <img
                  src={wallet.icon}
                  alt={wallet.name}
                  style={{ width: '24px', height: '24px', borderRadius: '4px' }}
                />
              )}
              <span style={{ flex: 1, textAlign: 'left' }}>{wallet.name}</span>
              {activeWallet?.name === wallet.name && <span>✓</span>}
            </button>
          ))}
        </div>
      )}

      {isPending && (
        <p className="subtitle" style={{ marginTop: '0.5rem', color: '#4b5563' }}>
          ⏳ Connecting...
        </p>
      )}

      {isError && (
        <div style={{ marginTop: '0.5rem', padding: '0.75rem', backgroundColor: '#fef2f2', borderRadius: '8px', border: '1px solid #ef4444' }}>
          <p style={{ fontSize: '0.875rem', color: '#991b1b' }}>
            ❌ {error?.message || 'Connection failed'}
          </p>
        </div>
      )}
    </div>
  );
}
