#!/bin/bash

echo "========================================"
echo "  Emergency Alert - Android APK Builder"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "[WARNING] Java is not detected!"
    echo "You need Android Studio installed to build APK"
    echo "Download from: https://developer.android.com/studio"
    echo ""
fi

echo "[1/5] Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install dependencies"
    exit 1
fi

echo ""
echo "[2/5] Building Next.js app..."
npm run build
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to build Next.js app"
    exit 1
fi

echo ""
echo "[3/5] Initializing Capacitor (if needed)..."
if [ ! -d "android" ]; then
    npx cap init "Emergency Alert" "com.emergencyalert.app" --web-dir=out
    if [ $? -ne 0 ]; then
        echo "[ERROR] Failed to initialize Capacitor"
        exit 1
    fi
fi

echo ""
echo "[4/5] Adding Android platform (if needed)..."
if [ ! -d "android" ]; then
    npx cap add android
    if [ $? -ne 0 ]; then
        echo "[ERROR] Failed to add Android platform"
        exit 1
    fi
fi

echo ""
echo "[5/5] Syncing files to Android..."
npx cap sync android
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to sync to Android"
    exit 1
fi

echo ""
echo "========================================"
echo "  BUILD COMPLETE!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Open Android Studio: npx cap open android"
echo "2. Connect your Android device or start emulator"
echo "3. Click 'Run' button in Android Studio to build APK"
echo ""
echo "The APK will be generated in:"
echo "android/app/build/outputs/apk/debug/app-debug.apk"
echo ""
