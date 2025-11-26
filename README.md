# Unit Converter - React Native Assignment

## Overview
A React Native app built with Expo that converts between different units:
- **Length**: Meters ↔ Feet
- **Temperature**: Celsius ↔ Fahrenheit

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (will be installed automatically)
- Expo Go app on your mobile device (for testing)

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

3. **Run on your device:**
   - Scan the QR code with Expo Go app (iOS) or Camera app (Android)
   - Or press `i` for iOS simulator, `a` for Android emulator

## Project Structure

```
rn-assignment-naresh-kumar-thodupunoori/
├── App.js                 # Main app entry point
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── README.md             # This file
└── src/
    ├── components/
    │   └── ConverterForm.js    # Main converter component
    └── screens/
        └── Home.js              # Home screen
```

## Dependencies

- **expo**: ~54.0.0
- **react**: 19.1.0
- **react-native**: 0.81.5
- **@react-native-picker/picker**: 2.11.1
- **expo-status-bar**: ~3.0.8
- **babel-preset-expo**: ~54.0.0 (devDependency)

## How to Use

1. Select conversion type (Length or Temperature)
2. Enter a value in the input field
3. Select the "From" unit
4. Select the "To" unit
5. The converted value will appear in real-time
6. Use the "Swap" button to quickly swap between units

## Conversion Formulas

### Length
- Meters to Feet: `feet = meters / 0.3048`
- Feet to Meters: `meters = feet * 0.3048`

### Temperature
- Celsius to Fahrenheit: `°F = (°C × 9/5) + 32`
- Fahrenheit to Celsius: `°C = (°F - 32) × 5/9`

## Expo Version
- Expo SDK: ~54.0.0

