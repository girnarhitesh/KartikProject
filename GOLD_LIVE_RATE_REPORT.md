# Gold Live Rate Report (gold-api.com)

## Production fetch location (confirmed)

Live rates are fetched **in the browser** from `src/utils/goldRates.js`:

- `GET https://api.gold-api.com/price/XAU` (USD per troy ounce)
- `GET https://api.frankfurter.dev/v1/latest?from=USD&to=INR` (current Frankfurter host; `.app` 301s here)

Both APIs are keyless. This works in **dev and production builds** (static hosting). The previous Vite middleware `/api/gold-rate` (APIVerve) only worked under `vite` / `vite preview`, so it was commented out / removed from the active config.

## Audit findings (summary)

Hardcoded/static rates lived in `GoldRateContext` (7500/6875), `chartData.js` bases, and FAQ static export. Dependent math: budget÷rate, grams×rate, 10g multiples, FAQ ×10/×12, chart multipliers. No coded GST/making-charge formulas (copy only).

## Calculation formulas

```
usdPerGram    = price / 31.1035
inrPerGram24k = usdPerGram * usdToInr
inrPerGram22k = inrPerGram24k * 0.917
inrPerGram18k = inrPerGram24k * 0.75
inrPer10g24k  = inrPerGram24k * 10
inrPer10g22k  = inrPerGram22k * 10
```

Full precision internally; `formatMoney` rounds to 2 decimals for display (en-IN).

## Cache & errors

- In-memory cache: **5 minutes** (`CACHE_TTL_MS`)
- Fetch timeout: **8 seconds**
- On failure: return last cache if present (`stale: true`); else UI shows **Rate unavailable** (never force 0/NaN as a “live” rate)
- Client refresh interval matches cache TTL

## Files changed

| File | Change |
|------|--------|
| `src/utils/goldRates.js` | **New** — fetch, cache, shared karat math |
| `src/utils/format.js` | INR display + `formatUpdatedAtIst` (Asia/Kolkata) |
| `src/context/GoldRateContext.jsx` | Uses `fetchLiveGoldRates()`; static 7500/6875 commented; unavailable state; manual override still works |
| `src/hooks/useGoldRates.js` | Supports 18K via `rateFor` |
| `vite.config.js` | Restored simple Vite config; APIVerve middleware retired (commented note) |
| `src/data/chartData.js` | Series scaled from live base rate; static bases commented |
| `src/sections/Chart/*` | Live baseRate + visible “Illustrative trend — not actual historical prices” |
| `src/sections/Rates/*` | Unavailable-safe cards; disclaimer under RateControls; last updated IST |
| `src/sections/Hero/HeroRateCard.jsx` | “Indicative rate · Updated \<IST\>” only (no full disclaimer) |
| Calculators / tables / compare | Use live rates; show Rate unavailable when needed |
| `src/data/faqs.js` | Static 7500/6875 export commented; live via `buildFaqs` |
| `.env.example` | `APIVERVE_KEY` commented (not required) |
| `GOLD_LIVE_RATE_REPORT.md` | This report |

## Code commented out (why)

- Static `7500` / `6875` initials in context — replaced by live gold-api.com
- Static `chartBases` — chart now scales from live rate
- Static FAQ `buildFaqs({7500,6875})` — use live context rates
- Hero “does not fetch live market prices” demo note — outdated
- APIVerve Vite middleware / `APIVERVE_KEY` — not used; would not work in static production

## How to test

1. Restart or refresh after pull (Vite should HMR most client files; restart if `vite.config.js` change did not reload).
2. Open the site — Hero/Rates should show live INR/g after the fetch.
3. Open DevTools → Network: requests to `api.gold-api.com` and `api.frankfurter.app`.
4. Reload within 5 minutes — second load should hit memory cache (no duplicate upstream calls from `fetchLiveGoldRates` until TTL).
5. Offline / block those hosts — after a successful cache, stale rates still show; with empty cache, UI shows **Rate unavailable**.
6. Chart label must read: **Illustrative trend — not actual historical prices**.

## Limitations

- Spot price ≠ Karimnagar jeweller quote (import duty, GST, making charges, margins excluded).
- Frankfurter INR is a **daily reference** FX rate, not a live bank/jewellery conversion.
- Keyless public APIs have **no uptime SLA**.
- Chart series are **illustrative**, scaled to today’s live rate — not real historical closes.
