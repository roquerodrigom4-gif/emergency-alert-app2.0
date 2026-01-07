@echo off
echo ========================================
echo   Emergency Alert - Android APK Builder
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if Java/Android Studio is installed
where java >nul 2>nul
if %errorlevel% neq 0 (
    echo [WARNING] Java is not detected!
    echo You need Android Studio installed to build APK
    echo Download from: https://developer.android.com/studio
    echo.
)

echo [1/5] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/5] Building Next.js app...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Failed to build Next.js app
    pause
    exit /b 1
)

echo.
echo [3/5] Initializing Capacitor (if needed)...
if not exist "android" (
    call npx cap init "Emergency Alert" "com.emergencyalert.app" --web-dir=out
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to initialize Capacitor
        pause
        exit /b 1
    )
)

echo.
echo [4/5] Adding Android platform (if needed)...
if not exist "android" (
    call npx cap add android
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to add Android platform
        pause
        exit /b 1
    )
)

echo.
echo [5/5] Syncing files to Android...
call npx cap sync android
if %errorlevel% neq 0 (
    echo [ERROR] Failed to sync to Android
    pause
    exit /b 1
)

echo.
echo ========================================
echo   BUILD COMPLETE!
echo ========================================
echo.
echo Next steps:
echo 1. Open Android Studio: npx cap open android
echo 2. Connect your Android device or start emulator
echo 3. Click "Run" button in Android Studio to build APK
echo.
echo The APK will be generated in:
echo android/app/build/outputs/apk/debug/app-debug.apk
echo.
pause
