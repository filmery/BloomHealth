# 🌿 Bloom — Lifestyle Tracking PWA

A calm, supportive health companion. No guilt, just growth.

---

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** (custom Bloom design system)
- **Firebase Auth + Firestore** (auth + cloud data)
- **Framer Motion** (liquid jar animations)
- **PWA** (installable on iPhone via Safari)

---

## Getting started

### 1. Clone and install

```bash
git clone https://github.com/you/bloom.git
cd bloom
npm install
```

### 2. Firebase setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication** → Email/Password
4. Enable **Firestore** → Start in production mode
5. Go to Project Settings → Add a Web App
6. Copy the config values

### 3. Environment variables

```bash
cp .env.example .env.local
```

Fill in your Firebase values in `.env.local`.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) on your iPhone (via your local network IP) for the best experience.

---

## Deploy to Netlify

1. Push to GitHub
2. Go to [Netlify](https://netlify.com) → New site from Git
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Add environment variables (same as `.env.local`) in Netlify → Site settings → Environment
6. Install the **Netlify Next.js plugin** (auto-detected from `netlify.toml`)

---

## PWA — Add to iPhone Home Screen

1. Open the deployed URL in **Safari on iPhone**
2. Tap the **Share** button (box with arrow)
3. Tap **Add to Home Screen**
4. Tap **Add** — Bloom is now a native-feeling app!

---

## Project structure

```
bloom/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   └── icons/                 # App icons (add your own)
│
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout + PWA meta
│   │   ├── page.tsx           # Entry point (auth routing)
│   │   ├── auth/page.tsx      # Sign in / Sign up
│   │   ├── onboarding/page.tsx
│   │   └── dashboard/
│   │       ├── layout.tsx     # Bottom nav wrapper
│   │       ├── page.tsx       # Home (calorie jar + stats)
│   │       ├── nutrition/page.tsx
│   │       ├── water/page.tsx
│   │       ├── activity/page.tsx
│   │       └── profile/page.tsx
│   │
│   ├── components/
│   │   ├── jars/
│   │   │   ├── CalorieJar.tsx  # Main animated SVG jar
│   │   │   └── MiniJar.tsx    # Protein/water/sleep mini jars
│   │   ├── layout/
│   │   │   └── BottomNav.tsx
│   │   └── ui/
│   │       ├── StatCard.tsx
│   │       ├── RecommendationCard.tsx
│   │       ├── MealItem.tsx
│   │       ├── WaterCups.tsx
│   │       ├── AddMealSheet.tsx
│   │       └── ServiceWorkerRegistrar.tsx
│   │
│   ├── hooks/
│   │   └── useBloom.ts        # All data hooks
│   │
│   ├── lib/
│   │   ├── firebase.ts        # Firebase init
│   │   ├── db.ts              # Firestore helpers + calculations
│   │   └── AuthContext.tsx    # Auth provider
│   │
│   └── styles/
│       └── globals.css        # Design tokens + base styles
│
├── .env.example
├── netlify.toml
├── tailwind.config.js
└── next.config.js
```

---

## Firestore structure

```
users/
  {userId}/
    profile/
      data → UserProfile document
    meals/
      {mealId} → MealLog document
    hydration/
      {logId} → HydrationLog document
```

---

## Extending Bloom

| Feature | How |
|---|---|
| Real food search | Integrate [Nutritionix API](https://www.nutritionix.com/business/api) in `AddMealSheet` |
| Apple Health sync | Use [Capacitor Health](https://github.com/capacitor-community/health) when wrapping in Capacitor |
| Push notifications | Firebase Cloud Messaging + service worker |
| Weekly history charts | Add `recharts` + query Firestore by date range |
| Barcode scanner | `@zxing/library` in browser |
| AI meal suggestions | Anthropic API call with user profile as context |

---

## Icons

Add your own app icons at:
- `public/icons/icon-192.png` (192×192)
- `public/icons/icon-512.png` (512×512)

Use [PWA Asset Generator](https://github.com/elegantapp/pwa-asset-generator) to auto-generate all sizes.

---

Built with care. No guilt. Just growth. 🌿
