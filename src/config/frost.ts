/**
 * Frost Configuration for Rialo Extension
 * 
 * This configures the Frost SDK for wallet integration.
 * Backend-focused setup - minimal blockchain interaction.
 */

import { createConfig } from '@rialo/frost';
import type { FrostConfig } from '@rialo/frost';

export const frostConfig: FrostConfig = createConfig({
  clientConfig: {
    chain: {
      id: 'rialo:devnet',
      name: 'Devnet',
      // Using local proxy or direct RPC (optional)
      rpcUrl: 'https://devnet.rialo.io:4101',
    },
  },
  // Auto-reconnect on extension reload
  autoConnect: true,
});
