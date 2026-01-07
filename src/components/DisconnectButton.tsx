/**
 * Disconnect Button Component
 * 
 * Handles wallet disconnection using Frost SDK.
 */

import React from 'react';
import { useDisconnectWallet, useIsConnected } from '@rialo/frost';

export function DisconnectButton() {
  const isConnected = useIsConnected();
  const { mutate: disconnect, isPending } = useDisconnectWallet({
    onSuccess: () => {
      console.log('✅ Wallet disconnected');
    },
  });

  if (!isConnected) return null;

  return (
    <button
      onClick={() => disconnect()}
      disabled={isPending}
      className="btn btn-outline"
      style={{ marginTop: 'auto', marginBottom: '0.5rem' }}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
        <line x1="12" y1="2" x2="12" y2="12"></line>
      </svg>
      <span>{isPending ? 'Disconnecting...' : 'Disconnect Wallet'}</span>
    </button>
  );
}
