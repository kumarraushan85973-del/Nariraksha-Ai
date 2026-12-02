# NariRaksha AI

NariRaksha AI is a React Native Android safety app with a bilingual English/Hindi UI.

## Current implementation status

- Existing dashboard, theme, and navigation are preserved.
- Trusted contacts can be added, removed, and stored locally on the device.
- SOS can request the device location and prepare an SMS draft containing a Google Maps location link.
- The user must review and send the SMS from their messaging app.
- The 112 button opens the phone dialer. The user confirms the call.
- Continuous background voice keyword detection, automatic SMS dispatch, cloud contact delivery, account login, and Gemini assistant are not yet implemented. The app must not be treated as a guaranteed emergency response system.

## Android build requirements

This project uses React Native 0.88.1. Use the matching toolchain:

- Node.js 22.13 or newer
- JDK 17
- Android Studio with Android SDK Platform 37
- Android Build Tools 37.0.0
- NDK 27.1.12297006 (Side by side)
- Android SDK Command-line Tools and Platform Tools

Install SDK components from Android Studio: **Tools → SDK Manager**. Set `ANDROID_HOME` to your Android SDK directory (normally `%LOCALAPPDATA%\Android\Sdk` on Windows) and add `%ANDROID_HOME%\platform-tools` to PATH.

## Install dependencies

From the project root in PowerShell:

```powershell
npm ci
```

## Open in Android Studio

1. Open Android Studio.
2. Choose **Open**.
3. Select the project's `android` folder (not only the root folder).
4. Wait for Gradle Sync to finish.
5. If Android Studio asks to install the Android SDK or NDK versions listed above, install them.
6. Select the `app` run configuration and a connected Android device or emulator.

## Build a debug APK

From the project root:

```powershell
cd android
.\gradlew.bat assembleDebug
```

The debug APK should be created at:

`android\app\build\outputs\apk\debug\app-debug.apk`

You can also use Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

## Install on an Android phone

Enable USB debugging, connect the phone, accept the debugging prompt, and run:

```powershell
cd android
.\gradlew.bat installDebug
```

Or copy `app-debug.apk` to your phone and install it. Android may ask you to allow installation from that file manager.

## Safety notes

- Test location permission and location accuracy outdoors before relying on the location link.
- Add a trusted contact and ask them to confirm the SMS draft arrives only after you press Send.
- Test the app with non-emergency sample messages; do not call 112 for testing.
- Background microphone access requires a visible, user-started foreground service and additional Android permission/policy work. It is deliberately not represented as active until that feature is implemented and tested.
- Keep another emergency method available. Never depend on an untested app as your only safety plan.
