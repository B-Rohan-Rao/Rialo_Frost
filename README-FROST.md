# Rialo Extension - Frost SDK Integration

**✅ STANDALONE Extension with REAL Frost SDK Integration**

This extension now uses the Frost SDK for **real wallet connectivity**. No more dummy data!

## 🎯 What's New - Real Backend Features

### ✅ Real Frost SDK Integration
- **Real wallet detection** - Scans for installed Rialo wallet extensions
- **Real connection flow** - Communicates with actual wallet extensions
- **Real account data** - Displays actual addresses from user's wallet
- **Real state management** - Proper connection state via Frost hooks
- **Event-driven architecture** - React to connection changes in real-time

### 🔧 Backend-Focused Features
This implementation focuses on **backend/infrastructure features** of Frost:

```typescript
// What's Implemented (Backend)
✅ useWallets()          - Detect installed wallets
✅ useWalletsReady()     - Check scan completion  
✅ useConnectWallet()    - Connect to wallet
✅ useDisconnectWallet() - Disconnect wallet
✅ useIsConnected()      - Connection status
✅ useConnectionStatus() - Detailed status
✅ useActiveAccount()    - Get real account data
✅ useActiveWallet()     - Get active wallet info

// Optional/Future (Blockchain)
⚠️ Transaction signing   - Can be added later
⚠️ Balance fetching      - Can be added later
⚠️ Message signing       - Can be added later
```

---

## 📦 Installation & Setup

### Step 1: Install Dependencies

```bash
# Navigate to rialo-extension folder
cd rialo-extension

# Install dependencies (npm or pnpm)
npm install
# or
pnpm install
```

### Step 2: Build the Extension

```bash
# Build for production
npm run build

# Or build with watch mode for development
npm run dev
```

This creates a `dist/` folder with the compiled extension.

### Step 3: Load in Browser

#### Chrome/Edge/Brave:
1. Open `chrome://extensions/`
2. Enable "Developer mode" (top-right toggle)
3. Click "Load unpacked"
4. Select the **`rialo-extension`** folder (NOT the dist folder)
5. Extension icon appears in toolbar!

#### Firefox:
1. Open `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select `manifest.json` from the **`rialo-extension`** folder
4. Extension loads!

---

## 🚀 Usage

### First Time Setup
1. **Install a Rialo Wallet** extension first (this extension connects TO a wallet)
2. Build this extension with `npm run build`
3. Load extension in browser
4. Click the Rialo icon in toolbar

### Connecting to Wallet
1. Extension popup opens
2. Shows list of detected wallets (real scan!)
3. Click on a wallet to connect
4. Wallet extension shows approval popup
5. Approve in the wallet
6. Extension shows your real address!

### What You'll See
- **No wallets found**: Install a Rialo-compatible wallet extension
- **Wallet list**: Click to connect to discovered wallets
- **Connected state**: Shows real address from your wallet
- **Connection status**: Real-time status indicator
- **Disconnect button**: Properly disconnects using Frost SDK

---

## 📁 Project Structure

```
rialo-extension/
├── src/
│   ├── components/
│   │   ├── App.tsx              - Main app component
│   │   ├── WalletList.tsx       - Wallet detection & connection
│   │   ├── AccountDisplay.tsx   - Show real account data
│   │   ├── ConnectionStatus.tsx - Real-time status
│   │   └── DisconnectButton.tsx - Disconnect functionality
│   ├── config/
│   │   └── frost.ts             - Frost SDK configuration
│   ├── types/
│   │   └── index.ts             - TypeScript types
│   └── popup.tsx                - Entry point
├── dist/                         - Built files (created by npm run build)
├── icons/                        - Extension icons
├── popup.html                    - HTML entry point
├── popup.css                     - Styles (unchanged)
├── manifest.json                 - Extension manifest (updated)
├── vite.config.ts               - Build configuration
├── tsconfig.json                - TypeScript config
├── package.json                 - Dependencies
└── README-FROST.md              - This file
```

---

## 🔧 Development

### Build Commands

```bash
# Development mode (watches for changes)
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

### Making Changes

1. Edit files in `src/`
2. Run `npm run dev` to auto-rebuild
3. Reload extension in browser:
   - Chrome: Go to `chrome://extensions/` and click reload icon
   - Firefox: Click reload in `about:debugging`

### Adding Features

Want to add transaction signing or balance display?

```typescript
// Add these imports to your component
import { useSignMessage, useSignAndSendTransaction } from '@rialo/frost';

// Sign messages
const { mutate: signMessage } = useSignMessage({
  onSuccess: (result) => {
    console.log('Signature:', result.signature);
  }
});

// Sign and send transactions
const { mutate: sendTx } = useSignAndSendTransaction({
  onSuccess: (result) => {
    console.log('Transaction:', result.signature);
  }
});
```

---

## 🧪 Testing

### Testing Wallet Detection
1. Install a Rialo-compatible wallet extension
2. Open Rialo extension
3. Should see wallet in the list

### Testing Connection
1. Click on detected wallet
2. Wallet popup should appear asking for approval
3. Approve in wallet
4. Extension should show "Connected" with your address

### Testing Disconnection
1. When connected, click "Disconnect Wallet"
2. Should return to wallet selection screen

---

## 🔍 How It Works

### Architecture

```
┌─────────────────────────────────────┐
│  Rialo Extension (This Extension)   │
│                                     │
│  ✅ Frost SDK Provider              │
│  ✅ React Components                │
│  ✅ Wallet Detection                │
│  ✅ Connection Management           │
└─────────────────────────────────────┘
            ↕️ Wallet Standard API
┌─────────────────────────────────────┐
│  User's Wallet Extension            │
│  (Rialo Wallet, etc.)               │
│                                     │
│  - Stores private keys              │
│  - Provides account info            │
│  - Signs transactions (when asked)  │
└─────────────────────────────────────┘
```

### No Password Required!
- Your extension never sees passwords or private keys
- The wallet extension handles all security
- Communication happens via standard Wallet APIs
- User approves all actions in their wallet

### Real vs Fake Data

**Before (Fake):**
```javascript
// Hardcoded dummy data
const address = "0x1234...5678"; // ❌ Fake!
```

**After (Real):**
```typescript
// Real data from Frost SDK
const account = useActiveAccount(); // ✅ Real!
console.log(account.address); // Actual address from wallet
```

---

## 🎓 Understanding Frost Hooks

### Basic Hooks (Used in this extension)

```typescript
// Wallet Discovery
useWallets()        - Returns array of detected wallet extensions
useWalletsReady()   - Returns true when scan is complete

// Connection
useConnectWallet()  - Mutation hook to connect to a wallet
useDisconnectWallet() - Mutation hook to disconnect

// Status
useIsConnected()    - Boolean: connected or not
useConnectionStatus() - String: 'connecting', 'connected', etc.

// Account Info
useActiveAccount()  - Returns { address, publicKey }
useActiveWallet()   - Returns { name, icon, features }
```

### All Hooks Return REAL Data
- No fake data
- No hardcoded values
- Actual information from connected wallets

---

## 🚨 Troubleshooting

### "No wallets found"
**Problem**: Extension shows no wallets

**Solution**: 
- Install a Rialo-compatible wallet extension first
- This extension connects TO wallets, it's not a wallet itself
- Refresh the extension after installing a wallet

### Build Errors
**Problem**: `npm run build` fails

**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install

# Or clear npm cache
npm cache clean --force
npm install
```

### Extension Won't Load
**Problem**: Browser shows error when loading

**Solution**:
- Make sure you ran `npm run build` first
- Load the root folder (rialo-extension), not the dist folder
- Check manifest.json points to `dist/popup.html`

### Connection Not Working
**Problem**: Click wallet but nothing happens

**Solution**:
- Check browser console for errors (F12)
- Make sure wallet extension is installed and unlocked
- Try disconnecting and reconnecting

---

## 📝 Important Notes

### ✅ Standalone Extension
- All dependencies are local (in package.json)
- No imports from parent folder
- Can be moved anywhere
- Fully self-contained

### ✅ Production Ready (Backend)
- Real wallet detection works
- Real connection flow works
- Real account data works
- Proper error handling
- TypeScript for type safety

### ⚠️ Optional Features
- Transaction signing - Can add with `useSignTransaction`
- Balance fetching - Can add with RPC calls
- Message signing - Can add with `useSignMessage`
- Network switching - Can add with Frost config

---

## 🎯 Next Steps

### Option 1: Use As-Is
The extension now has real wallet connectivity! It:
- Detects wallets ✅
- Connects to wallets ✅
- Shows real addresses ✅
- Manages connection state ✅

### Option 2: Add More Features
Add transaction signing:
```typescript
import { useSignAndSendTransaction } from '@rialo/frost';
// Implement in a new component
```

Add balance display:
```typescript
import { useNativeBalance } from '@rialo/frost';
const { formatted, refetch } = useNativeBalance();
```

---

## 📚 Resources

- [Frost SDK Documentation](https://docs.rialo.network/frost)
- [Wallet Standard](https://github.com/wallet-standard/wallet-standard)
- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [React Documentation](https://react.dev/)

---

## ⚖️ License

MIT

---

**🎉 Your extension now has REAL wallet integration powered by Frost SDK!**
