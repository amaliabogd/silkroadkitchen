# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock menu and seating data in TypeScript files, no server yet | Use sample data bundled with the app for the MVP |
| Saving bookings | AsyncStorage (`@react-native-async-storage/async-storage`) for bookings and pre-orders | Persists small amounts of app data on the device without a backend |
| Styling | React Native `StyleSheet` | Warm, soft colors with national-style details and large readable text for elderly guests |

## Data model
The data model follows the class diagram in `docs/uml/`. TODO: list the main
types (classes) and their fields.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No online payments, refunds, or cancellation fee collection in the first version