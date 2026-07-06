# SmartConvert

Fast, offline unit converter — 11 categories, professional dark/light UI, conversion history. Built with React Native + Expo (no currency/API dependency, no ads, no login).

## Tech Stack
- Expo SDK 54, Expo Router v6
- React 19.1.0 / React Native 0.81.5
- TypeScript
- Redux Toolkit + Redux Persist (AsyncStorage)

## Project Structure
```
smartconvert/
├── src/
│   ├── app/                  # expo-router screens (file-based routing)
│   │   ├── _layout.tsx       # Root layout: Redux Provider, Stack navigator
│   │   ├── index.tsx         # Home screen — category grid
│   │   ├── history.tsx       # History modal
│   │   ├── settings.tsx      # Settings modal (theme)
│   │   └── category/[id].tsx # Converter screen
│   ├── components/           # CategoryCard, ConversionCard, UnitPicker, SwapButton, EmptyState
│   ├── constants/             # theme.ts, categories.ts (all units + factors)
│   ├── hooks/                  # useAppTheme.ts
│   ├── store/                   # Redux store + slices (history, settings)
│   ├── utils/                    # convert.ts — the conversion engine
│   └── types/                     # shared TypeScript types
├── assets/                   # icon.png, adaptive-icon.png, splash-icon.png, feature-graphic.png
├── app.json
├── eas.json
└── package.json
```
Expo Router automatically detects `src/app/` — no extra config needed.

---

## 1. Naya Project Start Karna (Step by Step)

### A) Files copy karo
Ye poora `smartconvert` folder apne computer par kisi bhi jagah copy kar lo (e.g. `Desktop/smartconvert`).

### B) Requirements install karo (agar pehle se nahi hain)
```bash
node -v     # Node.js 20+ recommended
npm -v
npm install -g eas-cli
```

### C) Dependencies install karo
Project folder ke andar ja kar:
```bash
cd smartconvert
npm install
npx expo install --fix
```
`expo install --fix` is liye chalate hain taake saari packages exactly Expo SDK 54 ke compatible versions par lock ho jayein (agar kabhi koi version thodi purani/mismatch nikle to ye khud fix kar deta hai).

### D) App ko local par chalao
```bash
npx expo start
```
- Terminal me QR code aayega.
- Phone par **Expo Go** app install karo (Play Store se) aur QR scan karo — app turant chal jayegi.
- Ya `npx expo start --android` se emulator par chala sakte ho (Android Studio installed hona chahiye).

---

## 2. Naya GitHub Repo Banana

```bash
cd smartconvert
git init
git add .
git commit -m "Initial commit - SmartConvert"
```
GitHub par naya empty repository banao (bina README/gitignore ke), phir:
```bash
git remote add origin https://github.com/<your-username>/smartconvert.git
git branch -M main
git push -u origin main
```

---

## 3. Naya EAS Project Banana (zaroori — QuickConvert ka project ID reuse mat karna)

```bash
eas login
eas init
```
Ye command tumhare `app.json` ke `extra.eas.projectId` ko **naye** project ID se automatically update kar degi. Isse naya, independent EAS project bante hai jo purane QuickConvert se bilkul alag hoga.

---

## 4. Build Banana (Android)

Pehli baar internal testing ke liye APK:
```bash
eas build --platform android --profile preview
```

Play Store ke liye final AAB (app bundle):
```bash
eas build --platform android --profile production
```
- Pehli production build par EAS khud naya **keystore generate** kar dega (auto) — isko safe rakhna, dobara chahiye hogi future updates ke liye.
- Build complete hone par EAS ek download link dega (`.aab` file).

---

## 5. Play Console par Publish Karna

1. Naye Google Play **Developer account** (ya jo bhi organization account use karna hai) me login karo.
2. **Create app** → naam "SmartConvert" do.
3. Package name already `com.devhub.smartconvert` set hai `app.json` me — chaho to apna khud ka domain-based naam use kar sakte ho (e.g. `com.<yourname>.smartconvert`), bas build se pehle `app.json` me change kar lena.
4. Store listing me:
   - Icon: `assets/icon.png`
   - Feature graphic: `assets/feature-graphic.png` (1024×500, already correct size)
   - Screenshots: app chala kar khud le lena (phone/emulator se)
   - Short description, full description likh dena (app ke real features ke mutabiq)
5. **Data safety form** fill karo — history sirf local AsyncStorage me save hoti hai, koi data collect/share nahi hota.
6. Production track me `.aab` upload karo, review ke liye submit karo.

---

## Important Notes (Play Store Policy)

- Ye app QuickConvert se **UI, branding, package name, aur currency feature** ke lihaz se alag hai. Lekin agar tum ise sirf "reskin" ke tor par publish kar rahe ho, Google ki **Repetitive Content / Spam policy** ke tehat review/rejection ka risk rehta hai — khaaskar agar dono apps same developer identity se trace ho sakein.
- Policy-safe rehne ke liye koshish karo kam az kam 1 genuinely naya feature add karo (e.g. custom conversion favorites, widgets, unit-history export) taake app apni merit par khari ho.
- Har app ka apna alag keystore, alag EAS project, aur consistent, accurate store listing hona chahiye.

---

## Customizing Further
- **Add/remove categories or units** → `src/constants/categories.ts`
- **Change colors/branding** → `src/constants/theme.ts`
- **App name/package/icons** → `app.json`
- **Regenerate icons** → replace files in `assets/` (1024×1024 for icon/adaptive-icon, 1024×500 for feature-graphic)
