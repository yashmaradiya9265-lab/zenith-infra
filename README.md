# WIPA Features — Standalone App

Self-contained duplicate of the WIPA `/features` showcase (10 Languages `ColourWash`, 14 Platform Features `DishOrbitCarousel` + `FeatureDetailModal`, and 13 Resource Library `WordDrum`) ready to launch and host individually.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (both `/` and `/features` render the showcase).

## Production Build & Host

```bash
npm run build
npm start
```

### Optional Environment Variable

- `NEXT_PUBLIC_WIPA_SITE_URL` — Base URL used when clicking `Join WIPA` or `Visit ...` inside the detail modal (defaults to `https://www.womensipalliance.com`).
