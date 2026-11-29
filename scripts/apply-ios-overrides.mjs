import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const plistPath = path.join(rootDir, 'ios', 'App', 'App', 'Info.plist');

if (!fs.existsSync(plistPath)) {
  console.error('iOS Info.plist not found. Run "npx cap add ios" on macOS first.');
  process.exit(1);
}

let plist = fs.readFileSync(plistPath, 'utf8');

const entries = [
  ['UnityAdsGameId', '800459300'],
  ['UnityAdsPlatform', 'iOS'],
  ['UnityAdsRewardedPlacementId', 'BP_Rewarded_iOS'],
  ['UnityAdsInterstitialPlacementId', 'BP_Interstitial_iOS'],
  ['UnityAdsBannerPlacementId', 'BP_Banner_iOS'],
  [
    'NSUserTrackingUsageDescription',
    'Allows All World League Game Zone to deliver relevant gaming rewards and ad experiences on iOS.',
  ],
];

for (const [key, value] of entries) {
  const keyTag = `<key>${key}</key>`;
  if (!plist.includes(keyTag)) {
    plist = plist.replace(
      '</dict>',
      `  <key>${key}</key>\n  <string>${value}</string>\n</dict>`
    );
  }
}

fs.writeFileSync(plistPath, plist, 'utf8');
console.log('✅ Applied All World League Game Zone iOS Unity Ads Info.plist settings.');
