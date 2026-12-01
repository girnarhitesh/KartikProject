# Gold Rate API Report

## Summary

Live indicative gold rates are fetched server-side via APIVerve (USD spot) and converted to INR with open.er-api.com. Results are cached in memory for 15 minutes. The React app loads `/api/gold-rate` and updates the existing rate context (Hero, Rates, Calculator, Chart, FAQs) without a new layout.

## Env variable to add

Create a local `.env` (do not commit it) with:

```bash
APIVERVE_KEY=your_apiverve_key_here
```

Optional (already documented):

```bash
VITE_SITE_URL=https://www.karimnagargoldrate.com
```

**Important:** Do **not** use `VITE_APIVERVE_KEY`. Any `VITE_` variable is exposed to the browser.

After adding/changing `.env`, restart the Vite dev server so `vite.config.js` can load the key.

## Files changed

| File | What changed |
|------|----------------|
| `vite.config.js` | Added `/api/gold-rate` middleware (dev + preview): fetch gold USD + USD→INR, compute 24K/22K INR, 15‑min memory cache, 401/429/network fallback to last cache. |
| `src/context/GoldRateContext.jsx` | On mount (and every 15 min), fetches `/api/gold-rate` and sets `rate24` / `rate22` / `rateDate`. Keeps previous hardcoded initials as fallback. Adds `liveMeta`, `rateSource`, `ratesLoading`, `ratesError`. |
| `src/sections/Rates/RateControls.jsx` | Syncs inputs when live rates arrive; status text explains live/cache/manual. Previous manual-only status string commented out above the new logic. |
| `src/sections/Rates/RatesSection.jsx` | Subtitle copy updated to mention live + manual override. |
| `src/data/faqs.js` | Added `buildFaqs({ rate24, rate22 })` so FAQ answers use live amounts; kept `faqs` static export for compatibility. |
| `src/sections/Faq/FaqSection.jsx` | Builds FAQ list from current context rates. |
| `.env.example` | Documented `APIVERVE_KEY`. |
| `GOLD_RATE_API_REPORT.md` | This report. |

## Code commented out (and why)

- In `GoldRateContext.jsx`: commented note about initial fallback constants (hardcoded `7500` / `6875` remain as live-load fallbacks, not removed).
- In `RateControls.jsx`: previous manual-only `updatedText` assignment commented out and replaced with live/cache-aware messaging.

Nothing else was deleted.

## How to test

1. Add `APIVERVE_KEY` to `.env`.
2. Restart `yarn dev` (required after env/config changes).
3. Open `http://localhost:5173/api/gold-rate` — should return JSON with `ok: true`, `rate24`, `rate22`, `rate24Per10g`, `change24h`, `changeDirection`, `lastUpdated`, etc.
4. Reload the home page — Hero / Rates cards / calculators / FAQs should show the new INR rates.
5. Hit `/api/gold-rate` again within 15 minutes — response should include `fromCache: true` (no extra APIVerve credit spend for that window on the server).
6. Temporarily break the key to confirm error handling: with a prior successful cache, API should still return cached rates; without cache, JSON error (`unauthorized` / `rate_limited` / `upstream_error`).

## Calculations

- `rate24` (INR/g) = APIVerve `data.gram` (USD) × `rates.INR`
- `rate22` (INR/g) = `rate24 × 0.917`
- `rate24Per10g` = `rate24 × 10`
- `change24h` = APIVerve USD ounce change (passed through)
- `change24hInrPerGram` = converted indicative INR/g move from that 24h ounce change

## Limitations

- **Free APIVerve plan = USD only.** INR and karat fields from APIVerve are premium and are not used.
- **Spot ≠ jeweller price.** Converted INR spot ignores Indian import duty, GST, making charges, wastage, and local margins. Always treat as indicative.
- **Dev/preview only for the route today.** `/api/gold-rate` is implemented as Vite middleware (`yarn dev` / `vite preview`). A static host (plain CDN) will not run this middleware. For production on Vercel/Netlify, a serverless route file is still needed (ask before adding, e.g. `api/gold-rate.js`).
- Each successful APIVerve call costs **2 credits**; cache reduces repeat calls for 15 minutes per server process.
- FAQs and UI rates update together via shared context after the fetch succeeds.
