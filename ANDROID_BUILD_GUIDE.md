# 🤖 Android Build Guide - Emergency Alert App

This guide will help you create an Android APK from this project that you can install directly on Android devices.

---

## 📋 Prerequisites

Before building for Android, you need:

### 1. **Node.js** (Required)
- Download and install from: https://nodejs.org/
- Choose LTS version (recommended)

### 2. **Android Studio** (Required for APK building)
- Download from: https://developer.android.com/studio
- Install with default settings
- During setup, make sure to install:
  - Android SDK
  - Android SDK Platform
  - Android Virtual Device (for testing)

### 3. **Java Development Kit (JDK)**
- Usually installed automatically with Android Studio
- If not, download JDK 11 or higher from: https://adoptium.net/

---

## 🚀 Quick Start - Build Android APK

### **Option 1: Automated Build (Easiest)**

#### For Windows:
1. Double-click `BUILD_ANDROID.bat`
2. Wait for the build process to complete
3. Follow the on-screen instructions

#### For Mac/Linux:
1. Open Terminal in the project folder
2. Make the script executable:
   ```bash
   chmod +x BUILD_ANDROID.sh
   ```
3. Run the script:
   ```bash
   ./BUILD_ANDROID.sh
   ```

### **Option 2: Manual Build (Step by Step)**

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Build the Next.js App**
   ```bash
   npm run build
   ```

3. **Initialize Capacitor (First Time Only)**
   ```bash
   npx cap init "Emergency Alert" "com.emergencyalert.app" --web-dir=out
   ```

4. **Add Android Platform (First Time Only)**
   ```bash
   npx cap add android
   ```

5. **Sync Files to Android**
   ```bash
   npx cap sync android
   ```

6. **Open in Android Studio**
   ```bash
   npx cap open android
   ```

---

## 📱 Building the APK in Android Studio

Once Android Studio opens:

### **For Testing (Debug APK)**

1. **Connect Your Android Device:**
   - Enable "Developer Options" on your phone
   - Enable "USB Debugging"
   - Connect via USB cable
   - OR use Android Virtual Device (AVD) emulator

2. **Build and Run:**
   - Click the green "Play" button (▶️) at the top
   - Select your device
   - Wait for the app to install and launch

3. **Find the APK:**
   - Location: `android/app/build/outputs/apk/debug/app-debug.apk`
   - You can share this APK to install on other devices

### **For Distribution (Release APK)**

1. **Generate Signing Key (First Time Only):**
   ```bash
   cd android
   keytool -genkey -v -keystore emergency-alert.keystore -alias emergency-alert -keyalg RSA -keysize 2048 -validity 10000
   ```
   - Remember the passwords you set!

2. **Configure Signing:**
   - Create `android/key.properties`:
   ```properties
   storePassword=YOUR_KEYSTORE_PASSWORD
   keyPassword=YOUR_KEY_PASSWORD
   keyAlias=emergency-alert
   storeFile=emergency-alert.keystore
   ```

3. **Build Release APK:**
   - In Android Studio: Build → Generate Signed Bundle / APK
   - Choose APK
   - Select your keystore
   - Choose "release" build variant
   - Click "Finish"

4. **Find Release APK:**
   - Location: `android/app/build/outputs/apk/release/app-release.apk`
   - This is the production-ready APK for distribution

---

## 🔧 Troubleshooting

### "Command not found: npm"
- Node.js is not installed or not in PATH
- Install Node.js from https://nodejs.org/

### "Android SDK not found"
- Open Android Studio
- Go to: Tools → SDK Manager
- Install latest Android SDK

### "Capacitor sync failed"
- Delete `android` folder
- Run `npx cap add android` again

### App crashes on Android device
- Check that all permissions are granted
- Open Android Studio's Logcat to see error logs
- Make sure location services are enabled on device

### "Build failed" in Android Studio
- Clean project: Build → Clean Project
- Rebuild: Build → Rebuild Project
- Sync Gradle files: File → Sync Project with Gradle Files

---

## 📦 Installing APK on Android Devices

### Method 1: Direct USB Installation
1. Connect device via USB
2. Click "Run" in Android Studio
3. App installs automatically

### Method 2: APK File Share
1. Locate the APK file (see paths above)
2. Share the APK via:
   - USB transfer
   - Email
   - Messaging apps
   - Cloud storage
3. On the Android device:
   - Open the APK file
   - Allow "Install from Unknown Sources" if prompted
   - Tap "Install"

### Method 3: QR Code (for multiple devices)
1. Upload APK to a web server or cloud storage
2. Generate QR code with the download link
3. Users scan and download

---

## 🎯 After Installation

Once installed on Android devices:

1. **Enable Permissions:**
   - Location (for emergency alerts)
   - Notifications (for nearby emergencies)

2. **Test Features:**
   - GPS location tracking
   - Emergency alarm sound
   - Contact calling
   - Hotline calling

3. **Add to Home Screen:**
   - App automatically appears in app drawer
   - Long press icon to add to home screen

---

## 🌟 Publishing to Google Play Store (Optional)

To distribute through Google Play Store:

1. Create Google Play Developer account ($25 one-time fee)
2. Build signed release APK (or AAB format)
3. Create store listing with screenshots and description
4. Upload APK/AAB
5. Complete content rating questionnaire
6. Submit for review

More info: https://support.google.com/googleplay/android-developer/answer/9859152

---

## 📝 Environment Variables for Android

If your app uses Supabase, add environment variables:

1. Create `android/app/src/main/assets/capacitor.config.json`
2. Add your environment variables there, or
3. Use a hosted API endpoint that handles environment variables server-side

---

## ✅ What's Included

The Android build includes:
- PWA manifest (offline support)
- Service worker (caching)
- Native GPS/geolocation
- Native notifications
- Emergency alert sound
- All app features working offline (where possible)

---

## 🆘 Need Help?

- Capacitor Documentation: https://capacitorjs.com/docs
- Android Studio Guide: https://developer.android.com/studio/intro
- Stack Overflow: Tag with `capacitor` and `android`

---

**Built with Capacitor for maximum compatibility and performance!**
