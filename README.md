# Smart Inventory Manager

## Run on an Android phone
1. Install Node.js LTS, then run `npm install` and `npx expo start`.
2. Install Expo Go on the phone, join the same Wi-Fi and scan the QR code. The Expo Go version must support this project's Expo SDK.

## Build an APK
    npm install -g eas-cli
    eas login
    eas build -p android --profile preview
Open the link EAS prints and install the APK.

## Test checklist
Add a supplier and product; sell more than stock (must be refused); sell, purchase and adjust; compare Dashboard and Reports; close and reopen the app.

## Not included yet
Camera barcode scanning (type the code into search), database backup, CSV export, demo data, default minimum-stock setting, date-picker report filters.
