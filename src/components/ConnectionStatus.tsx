/**
 * Connection Status Component
 * 
 * Shows real-time connection status using Frost hooks.
 */

import React from 'react';
import { useConnectionStatus, useIsConnected } from '@rialo/frost';

export function ConnectionStatus() {
  const connectionStatus = useConnectionStatus();
  const isConnected = useIsConnected();

  const getStatusDisplay = () => {
    switch (connectionStatus) {
      case 'connecting':
        return { text: '⏳ Connecting...', color: '#fbbf24' };
      case 'reconnecting':
        return { text: '🔄 Reconnecting...', color: '#3b82f6' };
      case 'connected':
        return { text: '✅ Connected', color: '#22c55e' };
      case 'disconnected':
      default:
        return { text: '⭕ Disconnected', color: '#9ca3af' };
    }
  };

  const status = getStatusDisplay();

  return (
    <div
      style={{
        padding: '0.75rem',
        backgroundColor: '#f9fafb',
        borderRadius: '8px',
        border: '1px solid #e5e7eb',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
      }}
    >
      <div
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: status.color,
        }}
      />
      <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{status.text}</span>
    </div>
  );
}
