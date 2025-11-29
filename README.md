# ALX Coffee Shop App ☕

A beautiful and intuitive React Native mobile application for ordering coffee, built with Expo and TypeScript.

## 📱 Features

- **Onboarding Screen**: Welcome users with an engaging introduction
- **Home Screen**: Browse through a variety of coffee options
- **Detail Screen**: View detailed information about each coffee
- **Order Screen**: Customize and place your coffee order
- **Delivery Tracking**: Real-time tracking of your coffee delivery
- **Responsive Design**: Works seamlessly on iOS, Android, and Web

## 🛠️ Tech Stack

- **React Native** (0.73.6) - Mobile framework
- **Expo** (SDK 54) - Development platform
- **TypeScript** - Type safety
- **NativeWind** - Tailwind CSS for React Native
- **Lucide React Native** - Beautiful icons
- **React Native SVG** - SVG support

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v20.x (LTS) - [Download here](https://nodejs.org/)
- **Yarn**: Package manager
- **Expo Go**: Mobile app for iOS or Android (optional, for testing on physical devices)

### Checking Your Node.js Version

```bash
node --version
```

If you have a different version, download and install Node.js v20 LTS from [nodejs.org](https://nodejs.org/).

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd alx-coffee-shop-app
```

### 2. Install Dependencies

```bash
yarn install
```

Or if using npm:

```bash
npm install
```

### 3. Fix Dependency Issues (if needed)

If you encounter any dependency version mismatches:

```bash
npx expo install --fix
```

### 4. Start the Development Server

```bash
yarn start
```

Or:

```bash
npm start
```

## 📱 Running the App

Once the development server is running, you'll see a QR code and several options:

### On Physical Device (Recommended for Testing)

1. **iOS**: Download Expo Go from the App Store
2. **Android**: Download Expo Go from Google Play Store
3. Scan the QR code shown in your terminal
4. Or press `a` for Android or `i` for iOS

### On Web Browser

Press `w` in the terminal or navigate to `http://localhost:8081` in your browser

### On Emulator/Simulator

- **Android**: Press `a` (requires Android Studio with emulator)
- **iOS**: Press `i` (requires Xcode on macOS)

## 🔧 Available Commands

```bash
yarn start          # Start the development server
yarn android        # Run on Android
yarn ios            # Run on iOS
yarn web            # Run on web browser
```

### Development Server Commands

While the server is running, you can use these keyboard shortcuts:

- `r` - Reload the app
- `m` - Toggle menu
- `j` - Open debugger
- `w` - Open in web browser
- `a` - Open on Android
- `i` - Open on iOS
- `shift+m` - More tools

## 📂 Project Structure

```
alx-coffee-shop-app/
├── src/
│   ├── screens/
│   │   ├── OnboardingScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── DetailScreen.tsx
│   │   ├── OrderScreen.tsx
│   │   └── DeliveryTrackingScreen.tsx
│   ├── types/
│   │   └── index.ts
│   └── data/
│       └── mockData.ts
├── assets/
├── App.tsx
├── babel.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🐛 Troubleshooting & Common Issues

This section documents the actual challenges encountered during development and their solutions. These are real-world issues you might face when setting up this project.

### Issue #1: Initial Build Failure - Metro Bundler Port Conflict

**Error:**
```
error Command failed with exit code 1.
A task was canceled.
```

**Root Cause:** The Metro bundler port (8081) was already in use by another process, or there were corrupted cache files.

**Solution:**
```bash
# Kill existing Node processes
taskkill /F /IM node.exe  # Windows
# or
killall node  # macOS/Linux

# Clear all caches
rm -rf node_modules
rm -rf .expo
yarn cache clean
yarn install
yarn start --reset-cache
```

**Lesson Learned:** Always check for port conflicts and clear caches when encountering build failures.

---

### Issue #2: Missing Expo Package - Project Configuration Error

**Error:**
```
ConfigError: Cannot determine the project's Expo SDK version because the module `expo` is not installed.
```

**Root Cause:** The project was configured for Expo but the core `expo` package wasn't installed in node_modules.

**Solution:**
```bash
# Install expo
npm install expo
# or
yarn add expo

# Then install other Expo dependencies
npx expo install
```

**Why This Happened:** The project had Expo configuration files (`.expo` folder, `app.json`) but the actual package wasn't in dependencies.

---

### Issue #3: Node.js Version Incompatibility (Critical)

**Error:**
```
ERROR node_modules\expo\AppEntry.js: [BABEL] .plugins is not a valid Plugin property
Android Bundling failed
```

**Root Cause:** Node.js v24.7.0 is too new and unstable. Expo SDK 54 and React Native 0.73.6 are only compatible with Node.js v18 or v20 (LTS versions).

**The Journey:**
1. Initially had Node.js v24.7.0 installed
2. Attempted to use nvm (not installed on Windows)
3. Downloaded Node.js v20 LTS standalone binary
4. Had to properly extract and configure PATH
5. Removed Node.js v24 completely

**Complete Solution:**

**Step 1: Check Current Version**
```bash
node --version
# If you see v24.x.x or anything other than v18.x.x or v20.x.x, you need to change it
```

**Step 2: Uninstall Current Node.js**
- Windows: Settings → Apps → Node.js → Uninstall
- macOS: Use nvm or manually delete
- Linux: `sudo apt remove nodejs` or similar

**Step 3: Install Node.js v20 LTS**
- Go to [nodejs.org](https://nodejs.org/)
- Download **20.x.x LTS** (NOT the "Current" version)
- Run installer as Administrator (Windows)
- **Important:** Check "Add to PATH" during installation

**Step 4: Verify Installation**
```bash
# Close and reopen terminal/VS Code completely
node --version  # Should show v20.x.x
npm --version   # Should work
```

**Step 5: Reinstall All Dependencies**
```bash
rm -rf node_modules
rm -rf .expo
yarn cache clean
yarn install
```

**Why This Is Critical:** Node.js v24+ introduces breaking changes that aren't compatible with React Native's Metro bundler and Babel configuration. Always use LTS versions for production projects.

---

### Issue #4: Yarn Not Installed

**Error:**
```bash
bash: yarn: command not found
```

**Root Cause:** Yarn package manager wasn't installed globally after Node.js installation.

**Solution:**
```bash
# Run as Administrator on Windows
npm install -g yarn

# Verify
yarn --version
```

**Note:** If you get permission errors, run your terminal/PowerShell as Administrator.

---

### Issue #5: Babel Configuration Syntax Error

**Error:**
```
ERROR node_modules\expo\AppEntry.js: [BABEL] .plugins is not a valid Plugin property
```

**Root Cause:** The `babel.config.js` file had incorrect syntax or was referencing plugins that weren't installed.

**Original (Incorrect) Configuration:**
```javascript
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['nativewind/babel'],  // Plugin not installed or misconfigured
  };
};
```

**Fixed Configuration:**
```javascript
module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Removed plugins line since nativewind wasn't properly configured
  };
};
```

**If Using NativeWind:** Make sure to install it first:
```bash
yarn add nativewind
yarn add --dev tailwindcss@3.3.2
```

---

### Issue #6: Missing File Extension

**Error:**
```
Unable to resolve './src/screens/DeliveryTrackingScreen' from 'App.tsx'
```

**Root Cause:** The file was named `DeliveryTrackingScreen` (without `.tsx` extension), but TypeScript/React Native expects `.tsx` or `.ts` files.

**How We Discovered It:**
```bash
$ ls -la src/screens/
-rw-r--r-- 1 celln 197609 8751 Nov 27 11:25 DeliveryTrackingScreen  # Missing .tsx
-rw-r--r-- 1 celln 197609 8286 Nov 27 11:24 DetailScreen.tsx        # Has .tsx
-rw-r--r-- 1 celln 197609 9968 Nov 27 11:24 HomeScreen.tsx          # Has .tsx
```

**Solution:**
```bash
# Rename the file
mv src/screens/DeliveryTrackingScreen src/screens/DeliveryTrackingScreen.tsx

# Then restart
yarn start --clear
```

**Prevention:** Always create React Native TypeScript files with `.tsx` extension (or `.ts` for non-component files).

---

### Issue #7: Missing react-native-svg Dependency

**Error:**
```
Unable to resolve 'react-native-svg' from 'node_modules\lucide-react-native\...'
```

**Root Cause:** The `lucide-react-native` icon library requires `react-native-svg` as a peer dependency, but it wasn't installed.

**Solution:**
```bash
yarn add react-native-svg

# Restart the bundler
yarn start --clear
```

**Why This Happens:** Icon libraries like Lucide use SVG for rendering icons. React Native doesn't support SVG natively, so `react-native-svg` is required.

---

### Issue #8: Dependency Version Mismatch (The Final Boss)

**Error:**
```
[runtime not ready] invariant violation
```

**Root Cause:** After checking `package.json`, found:
```json
{
  "react": "18.2.0",      // Version 18
  "react-dom": "19.1.0"   // Version 19 - MISMATCH!
}
```

React and React-DOM must be on the same major version. This mismatch caused runtime initialization failures.

**The Fix:**
```bash
# Expo's automatic dependency fixer
npx expo install --fix

# This automatically:
# 1. Detects version mismatches
# 2. Updates packages to compatible versions
# 3. Ensures all packages work with your Expo SDK version
```

**After Running:**
```json
{
  "react": "18.2.0",
  "react-dom": "18.2.0"  // Now matches!
}
```

**Then:**
```bash
yarn start --clear
```

**Success! 🎉**

---

### Complete Troubleshooting Checklist

If you encounter ANY issues, run through this checklist in order:

1. **Check Node.js Version**
   ```bash
   node --version  # Must be v18.x or v20.x
   ```

2. **Clear All Caches**
   ```bash
   rm -rf node_modules
   rm -rf .expo
   rm -rf yarn.lock
   yarn cache clean
   ```

3. **Reinstall Dependencies**
   ```bash
   yarn install
   ```

4. **Fix Dependency Versions**
   ```bash
   npx expo install --fix
   ```

5. **Verify Babel Config**
   - Check `babel.config.js` has correct syntax
   - Remove plugin references if plugins aren't installed

6. **Check File Extensions**
   - All component files should end in `.tsx`
   - All type files should end in `.ts`

7. **Restart with Clear Cache**
   ```bash
   yarn start --clear
   ```

8. **If Still Failing - Nuclear Option**
   ```bash
   # Delete EVERYTHING and start fresh
   rm -rf node_modules
   rm -rf .expo
   rm -rf yarn.lock
   rm -rf package-lock.json
   yarn cache clean
   npm cache clean --force
   
   # Reinstall from scratch
   yarn install
   npx expo install --fix
   yarn start --clear
   ```

---

### Quick Reference: Common Errors & Solutions

| Error Message | Quick Fix |
|--------------|-----------|
| `Command failed with exit code 1` | Clear cache + reinstall |
| `Cannot determine Expo SDK version` | `npm install expo` |
| `.plugins is not a valid Plugin property` | Fix babel.config.js + check Node version |
| `yarn: command not found` | `npm install -g yarn` |
| `node: command not found` | Install Node.js v20 LTS |
| `Unable to resolve module` | Install missing package + `yarn start --clear` |
| `[runtime not ready] invariant violation` | `npx expo install --fix` |
| File not found (with correct path) | Check file extension (add `.tsx`) |

---

### Environment Verification Script

Run this to verify your environment is set up correctly:

```bash
# Check Node.js version
echo "Node version:"
node --version  # Should be v20.x.x or v18.x.x

# Check npm
echo "npm version:"
npm --version

# Check yarn
echo "Yarn version:"
yarn --version

# Check Expo CLI
echo "Expo version:"
npx expo --version

# If all commands work, you're good to go!
```

---

### Pro Tips to Avoid These Issues

1. **Always Use LTS Node.js Versions:** Use Node.js v18 or v20, never use "Current" versions
2. **Run `npx expo install --fix` After Setup:** This catches dependency mismatches early
3. **Check File Extensions:** TypeScript files need `.ts` or `.tsx`
4. **Clear Cache When Switching Branches:** `yarn start --clear`
5. **Use `npx expo install` Instead of `yarn add`:** For Expo-specific packages, this ensures compatibility
6. **Read Error Messages Carefully:** The stack trace usually points to the exact issue
7. **One Error at a Time:** Fix the first error before worrying about subsequent ones
8. **Keep Dependencies Updated:** Run `npx expo install --fix` regularly

---

### The Complete Setup Journey (What We Did)

This is the actual sequence of commands and fixes that got the app working:

```bash
# 1. Initial attempt - FAILED (port conflict)
yarn start
# Error: Command failed with exit code 1

# 2. Cleared cache - FAILED (missing expo)
rm -rf node_modules
yarn cache clean
yarn install
yarn start
# Error: Cannot determine Expo SDK version

# 3. Installed expo - FAILED (babel error)
npm install expo
yarn start
# Error: .plugins is not a valid Plugin property

# 4. Discovered Node.js v24 issue - FAILED (incompatible version)
node --version  # v24.7.0
# Solution: Download Node.js v20 LTS

# 5. Uninstalled Node v24, installed v20 - FAILED (yarn missing)
node --version  # v20.19.6 ✓
yarn start
# Error: yarn: command not found

# 6. Installed yarn - FAILED (file extension)
npm install -g yarn
rm -rf node_modules
yarn install
yarn start
# Error: Unable to resolve DeliveryTrackingScreen

# 7. Fixed file extension - FAILED (missing react-native-svg)
mv src/screens/DeliveryTrackingScreen src/screens/DeliveryTrackingScreen.tsx
yarn start
# Error: Unable to resolve react-native-svg

# 8. Installed react-native-svg - FAILED (dependency mismatch)
yarn add react-native-svg
yarn start --clear
# Error: [runtime not ready] invariant violation

# 9. Fixed dependencies - SUCCESS! 🎉
npx expo install --fix
yarn start --clear
# ✓ Web Bundled successfully
# ✓ Android Bundled successfully
# APP IS RUNNING!
```

**Total Time:** ~2 hours  
**Issues Fixed:** 8  
**Lessons Learned:** Priceless

---

### When All Else Fails

If you've tried everything and still can't get it working:

1. **Start with a fresh Expo project:**
   ```bash
   npx create-expo-app@latest test-app
   cd test-app
   yarn start
   ```
   
   If this works, gradually copy your code over.

2. **Check Expo Status:** Visit [status.expo.dev](https://status.expo.dev/) to ensure services are operational

3. **Ask for Help:** Provide:
   - Node.js version (`node --version`)
   - Expo version (`npx expo --version`)
   - Full error message
   - Output of `npx expo-doctor`

4. **Run Expo Doctor:**
   ```bash
   npx expo-doctor
   ```
   This checks for common issues and suggests fixes

## 🔄 Clearing Cache

If you encounter persistent issues:

```bash
# Clear Metro bundler cache
yarn start --clear

# Or manually clear all caches
rm -rf node_modules
rm -rf .expo
rm -rf yarn.lock
yarn cache clean
yarn install
```

## 📦 Key Dependencies

- `expo`: Development platform and tooling
- `react-native`: Mobile framework
- `typescript`: Type safety
- `nativewind`: Styling with Tailwind CSS
- `lucide-react-native`: Icon library
- `react-native-svg`: SVG support for icons

## 🎨 Styling

This project uses **NativeWind** (Tailwind CSS for React Native). Styles are applied using Tailwind utility classes directly in your components.

Example:
```tsx
<View className="flex-1 bg-gray-100 p-4">
  <Text className="text-xl font-bold text-gray-900">
    Welcome
  </Text>
</View>
```

## 📝 TypeScript

The project is fully typed with TypeScript. Key types are defined in `src/types/index.ts`:

- `Coffee`: Coffee item details
- `Order`: Order information
- `Screen`: Navigation screen names
- `Courier`: Delivery courier details

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 👨‍💻 Development Notes

### Important Configuration Files

- `babel.config.js`: Babel transpiler configuration
- `tsconfig.json`: TypeScript configuration
- `tailwind.config.js`: Tailwind/NativeWind configuration
- `app.json`: Expo app configuration
- `package.json`: Dependencies and scripts

### Environment Requirements

- Node.js v20.x (LTS) - Required for compatibility
- Expo SDK 54
- React 18.2.0
- React Native 0.73.6

### Known Issues

- Node.js v24+ is not compatible - use v20 LTS
- Must use `npx expo install --fix` after initial installation to ensure dependency compatibility

## 📞 Support

If you encounter any issues:

1. Check the Troubleshooting section above
2. Clear cache and reinstall dependencies
3. Ensure you're using Node.js v20 LTS
4. Run `npx expo install --fix`

## 🎉 Cheers!