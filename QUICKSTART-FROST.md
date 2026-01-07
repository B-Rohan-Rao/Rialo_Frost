# 🚀 Quick Start - Frost SDK Integration

## ⚡ Get Started in 4 Steps

### Step 1: Install Dependencies (2 min)
```bash
cd rialo-extension
npm install
```

### Step 2: Build the Extension (1 min)
```bash
npm run build
```
This creates the `dist/` folder with compiled files.

### Step 3: Load in Browser (1 min)

**Chrome/Edge:**
1. Go to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the **rialo-extension** folder

**Firefox:**
1. Go to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select `manifest.json`

### Step 4: Test Real Features (2 min)
1. Click Rialo icon in toolbar
2. Extension scans for installed wallets
3. Click a wallet to connect
4. See your REAL wallet address!

---

## ✅ What's Real Now

- **Real wallet detection** - Finds installed Rialo wallets
- **Real connection** - Communicates with wallet extensions
- **Real addresses** - Shows actual account from your wallet
- **Real state** - Proper connection management

---

## 📝 Development Mode

```bash
# Watch mode - rebuilds on file changes
npm run dev
```

Edit files in `src/`, extension auto-rebuilds!

---

## 🔧 Need Help?

See [README-FROST.md](README-FROST.md) for complete documentation.

### Common Issues:

**"No wallets found"**
→ Install a Rialo wallet extension first

**Build fails**
→ Run `npm install` again

**Extension won't load**
→ Make sure you ran `npm run build`

---

**🎉 You now have REAL Frost SDK integration!**
