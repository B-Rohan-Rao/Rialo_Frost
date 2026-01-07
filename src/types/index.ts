/**
 * Type definitions for the Rialo Extension
 */

export interface WalletInfo {
  name: string;
  icon?: string;
  connected: boolean;
}

export interface AccountInfo {
  address: string;
  publicKey: Uint8Array;
}

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'reconnecting';
