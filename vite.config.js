import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
//
// PRODUCTION NOTE: Live gold rates are fetched CLIENT-SIDE in
// src/utils/goldRates.js (gold-api.com + Frankfurter, keyless + CORS).
// Vite middleware only runs in `vite` / `vite preview`, NOT in a static
// production build — so the old /api/gold-rate middleware was retired.
//
// --- OLD APIVerve SERVER MIDDLEWARE (commented out — replaced by client goldRates.js) ---
// import { defineConfig, loadEnv } from 'vite'
// const CACHE_TTL_MS = 15 * 60 * 1000
// const GOLD_URL = 'https://api.apiverve.com/v1/goldprice'
// const FX_URL = 'https://open.er-api.com/v6/latest/USD'
// ... createGoldRateMiddleware(env) attached via configureServer / configurePreviewServer
 // See git history or GOLD_RATE_API_REPORT.md for the previous implementation.

export default defineConfig({
  plugins: [react()],
})
