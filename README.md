# All World League — Game Zone (iOS App Store Project)

Dedicated Capacitor 6 iOS Gaming App targeting **`https://allworldleague.org/game-zone`** (`bundleId: org.allworldleague.gamezone`) with Apple iOS Unity Ads configured:
- **Unity Game ID (iOS):** `800459300`
- **Rewarded Placement:** `BP_Rewarded_iOS`
- **Interstitial Placement:** `BP_Interstitial_iOS`
- **Banner Placement:** `BP_Banner_iOS`

## Important Note About Apple App Store `.ipa` Compilation
Apple requires **macOS + Xcode + an Apple Developer account** to compile and sign a store-ready `.ipa` binary (Linux servers cannot sign iOS binaries).

## Option A — Build on a Mac (Recommended for App Store Upload)
1. Extract this folder on macOS.
2. Run:
   ```bash
   npm install
   npx cap add ios
   npx cap sync ios
   npm run ios:apply-overrides
   npx cap open ios
   ```
3. In Xcode: select your **Team** (Apple Developer Account) under **Signing & Capabilities**, then click **Product → Archive → Distribute App → App Store Connect**.

## Option B — Build via GitHub Actions (macOS Cloud Runner)
Upload this folder to a GitHub repository and run **Actions → Build All World League Game Zone iOS App (.ipa)** on `macos-latest`.
