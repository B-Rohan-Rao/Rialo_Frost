# Rialo Browser Extension

Hey there! 👋 Welcome to the Rialo browser extension. This is a wallet connector extension that helps you interact with Rialo blockchain wallets - kind of like how your phone's camera app connects to different photo apps.

## What Does This Thing Actually Do?

Think of this extension like a **matchmaker app for wallets**. Here's the best way to understand it:

### The Phone App Analogy

Imagine you have a photo editing app on your phone. When you tap "Share Photo", your phone shows you a list of apps where you can send it - Instagram, WhatsApp, Email, etc. Your photo app isn't Instagram itself, it's just helping you connect TO Instagram.

**That's exactly what this extension does!**

- **This extension** = The photo editing app
- **Wallet extensions** (like Rialo Wallet) = Instagram, WhatsApp, etc.
- **Your job** = Choose which one to connect to

This extension:
1. Scans your browser to see what wallet extensions you have installed
2. Shows you a list of available wallets
3. Lets you connect to one
4. Displays your wallet address once connected

**Important:** This extension doesn't store your private keys or passwords. It just talks to wallet apps that DO store them (like MetaMask or Rialo Wallet).

## What's Working Right Now ✅

Good news! The core backend features are up and running:

### Implemented Features:
- ✅ **Real wallet detection** - Uses Frost SDK to scan for installed wallet extensions
- ✅ **Connection management** - Can connect/disconnect from wallets
- ✅ **Account display** - Shows your real wallet address when connected
- ✅ **Connection status** - Live status indicator (connecting, connected, disconnected)
- ✅ **React + TypeScript** - Modern, type-safe code
- ✅ **Standalone build** - Everything self-contained, no parent dependencies

### What You'll See:
When you open the extension popup, you'll see:
- A welcome screen with "Available Wallets"
- "Scanning for wallets..." message
- If a Rialo wallet is installed: You'll see it in the list
- If no wallets: A message saying "No wallets found"

## What's NOT Done Yet ⚠️

This is still a work in progress! Here's what we haven't built yet:

### Missing Features:
- ⚠️ **Transaction signing** - Can't sign or send transactions yet
- ⚠️ **Message signing** - Can't sign messages yet
- ⚠️ **Balance display** - Can't fetch or show your balance
- ⚠️ **Network switching** - Stuck on whatever network the wallet uses
- ⚠️ **Multiple accounts** - Only shows one account, can't switch

**In other words:** Right now it's like having a phone that can DETECT other phones nearby but can't actually call them yet. The infrastructure is there, but we need to add the actual blockchain interaction features.

## How to Use This Extension

### Prerequisites
You need these installed:
- Node.js (version 16 or higher)
- npm or pnpm
- A Rialo-compatible wallet extension (more on this below)

### Setup Steps

**1. Install Dependencies**
```bash
cd rialo-extension
npm install
```

**2. Build the Extension**
```bash
npm run build
```
This compiles the TypeScript/React code into plain JavaScript that browsers can understand.

**3. Load in Browser**

**For Chrome/Edge/Brave:**
1. Open `chrome://extensions/`
2. Turn on "Developer mode" (toggle in top-right)
3. Click "Load unpacked"
4. Select the `rialo-extension` folder
5. Done! The icon should appear in your toolbar

**For Firefox:**
1. Open `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select `manifest.json` from the folder
4. Note: Firefox extensions are temporary and reset when you close the browser

### Testing the Extension

**Important:** You'll need a Rialo wallet extension installed to see anything useful!

**Why?** Because this extension is looking for OTHER extensions (wallet apps). It's like trying to share a photo when you don't have Instagram installed - nothing shows up in the share menu.

**Options:**
1. Install a Rialo Wallet extension from the Chrome Web Store (if available)
2. Or use the mock wallet mode for testing (see Development section below)

**Note:** MetaMask won't work! It's for Ethereum, not Rialo. Different blockchain = different wallet standard.

## Understanding the Build Process

You might be wondering: "Why do I need to run `npm run build`? The old version just worked!"

Good question! Here's the deal:

### Before (Old Extension):
```
popup.html → popup.js (plain JavaScript)
Browser reads it directly ✅
```

### Now (With React + Frost):
```
popup.html → src/popup.tsx (TypeScript + React)
Browser CAN'T read this directly ❌
Need to compile it first ⚙️
npm run build → dist/popup.js (plain JavaScript)
Browser reads the compiled version ✅
```

Think of it like cooking: You can eat raw vegetables (plain JS), but if you want a fancy meal (React + TypeScript), you need to cook it first (build process).

## Development Workflow

### Making Changes

**1. Start Development Mode**
```bash
npm run dev
```
This watches your files and auto-rebuilds when you save changes. Leave it running!

**2. Edit Code**
Make changes to files in the `src/` folder.

**3. Reload Extension**
- Go to `chrome://extensions/`
- Click the reload icon on your extension
- Test your changes

### Project Structure

```
rialo-extension/
├── src/                          # Your source code
│   ├── components/
│   │   ├── App.tsx              # Main app
│   │   ├── WalletList.tsx       # Shows available wallets
│   │   ├── AccountDisplay.tsx   # Shows connected account
│   │   ├── ConnectionStatus.tsx # Connection indicator
│   │   └── DisconnectButton.tsx # Disconnect button
│   ├── config/
│   │   └── frost.ts             # Frost SDK configuration
│   └── popup.tsx                # Entry point
├── dist/                         # Compiled files (created by build)
│   ├── popup.html
│   ├── popup.js                 # React app compiled to JS
│   ├── popup.css
│   └── icons/                   # Icons copied here
├── icons/                        # Source icons
├── manifest.json                # Extension config (points to dist/)
├── popup.html                   # HTML template
├── popup.css                    # Styles
└── vite.config.ts              # Build configuration
```

**What the browser actually loads:**
- `manifest.json` (reads config)
- `dist/popup.html` (entry point)
- `dist/popup.js` (your React app, compiled)
- `dist/popup.css` (styles)
- `dist/icons/` (images)

## How Frost SDK Works

This is pretty cool, so let me explain:

### The Wallet Detection Magic

**What Frost SDK does:**
1. Sends out a signal: "Hey browser, any wallet extensions here?"
2. Listens for responses from wallet extensions
3. Wallet extensions register themselves: "Yeah! I'm Rialo Wallet!"
4. Frost collects all the responses
5. Your UI displays the list

**What it's looking for:**
- Extension name ("Rialo Wallet")
- Extension icon
- Supported features (can it sign messages? transactions?)
- Supported blockchains (Rialo mainnet? testnet?)

**What it's NOT looking for:**
- Your private keys (never!)
- Your passwords (never!)
- Your balance
- Your transaction history

**The Protocol:** Frost uses something called the "Wallet Standard Protocol" - an industry standard that many wallets support. It's like USB-C for wallets - a common language they all speak.

## Common Issues & Solutions

### "Scanning for wallets..." Never Ends

**Problem:** Extension keeps scanning but finds nothing.

**Why:** No compatible wallet extension is installed.

**Solution:** 
- Install a Rialo Wallet extension (if it exists)
- Or I can show you how to add mock wallet data for testing

### "I Have MetaMask, Why Isn't It Detected?"

**Problem:** MetaMask shows up in your browser but not in the extension.

**Why:** MetaMask is for Ethereum blockchain, not Rialo. They use different standards.

**Analogy:** It's like trying to play Xbox games on a PlayStation - wrong platform!

**Solution:** You need a Rialo-specific wallet.

### Build Errors

**Problem:** `npm run build` fails

**Solution:**
```bash
# Clean slate approach
rm -rf node_modules
rm -rf dist
npm install
npm run build
```

### Popup is Blank

**Problem:** Extension loads but shows nothing

**Why:** Build didn't complete or paths are wrong

**Solution:**
1. Make sure `npm run build` succeeded (no errors)
2. Check that `dist/` folder exists
3. Reload the extension in browser

## Adding Features (For Developers)

Want to add transaction signing or balance display? Here's how:

### Example: Adding Message Signing

```typescript
// In a new component or existing one
import { useSignMessage } from '@rialo/frost';

function SignMessageButton() {
  const { mutate: signMessage, isPending } = useSignMessage({
    onSuccess: (result) => {
      console.log('Signature:', result.signature);
      alert('Message signed successfully!');
    },
    onError: (error) => {
      alert('Failed: ' + error.message);
    }
  });

  return (
    <button 
      onClick={() => signMessage({ message: 'Hello Rialo!' })}
      disabled={isPending}
    >
      {isPending ? 'Signing...' : 'Sign Message'}
    </button>
  );
}
```

### Example: Adding Balance Display

```typescript
import { useNativeBalance } from '@rialo/frost';

function BalanceDisplay() {
  const { formatted, isLoading, refetch } = useNativeBalance();

  if (isLoading) return <p>Loading balance...</p>;

  return (
    <div>
      <p>Balance: {formatted} RIA</p>
      <button onClick={() => refetch()}>Refresh</button>
    </div>
  );
}
```

## Technical Stack

Just so you know what's under the hood:

- **Frontend Framework:** React 19.1.0
- **Language:** TypeScript 5.9.3
- **Build Tool:** Vite 7.1.11
- **Wallet SDK:** Frost SDK 0.1.0
- **Extension Standard:** Manifest V3

## Where to Go From Here

### If You're Testing:
1. Set up mock wallet data (ask me how!)
2. Test the UI flows
3. Add more features

### If You're Deploying:
1. Get a real Rialo wallet extension
2. Test the full connection flow
3. Add transaction features
4. Package for distribution

### Resources:
- [Frost SDK Documentation](https://docs.rialo.network/frost)
- [Wallet Standard Spec](https://github.com/wallet-standard/wallet-standard)
- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)

## Questions?

Got stuck? Here are the most common things people ask:

**Q: Do I need to rebuild after every change?**  
A: Use `npm run dev` - it auto-rebuilds when you save files!

**Q: Can I delete the old popup.js files?**  
A: The old files are renamed to `.old.js` - you can delete them if you want.

**Q: Is this a real wallet?**  
A: No! This connects TO wallets. It's like the share button, not the Instagram app itself.

**Q: Why can't it find my MetaMask?**  
A: Wrong blockchain. MetaMask = Ethereum. This = Rialo. Different standards.

**Q: How do I add transaction features?**  
A: Use Frost hooks like `useSignAndSendTransaction`. Check the examples above!

## Final Thoughts

This extension is a solid foundation! The hard part (wallet detection, connection management, state handling) is done. Now it just needs the blockchain interaction features added on top.

Think of it like having a car with an engine, wheels, and steering wheel - it runs and drives! But maybe it needs air conditioning, a radio, and cup holders (transaction signing, balance display, etc.).

Happy coding! 🚀

---

**Version:** 1.0.0  
**Last Updated:** January 2026  
**Status:** Core backend features complete, blockchain features pending
