/**
 * Shared live gold-rate fetch, in-memory cache, and karat calculations.
 * Client-side only (keyless APIs). Used by GoldRateContext and any consumer
 * that needs the same numbers — no duplicate math elsewhere.
 */

export const TROY_OUNCE_GRAMS = 31.1035
export const KARAT_22_FACTOR = 0.917
export const KARAT_18_FACTOR = 0.75
export const CACHE_TTL_MS = 5 * 60 * 1000
export const FETCH_TIMEOUT_MS = 8000

const GOLD_URL = 'https://api.gold-api.com/price/XAU'
// frankfurter.app redirects here; call the current host directly.
const FX_URL = 'https://api.frankfurter.dev/v1/latest?from=USD&to=INR'

/** @type {{ data: object | null, expiresAt: number }} */
const memoryCache = {
  data: null,
  expiresAt: 0,
}

/**
 * Pure calculation from USD/oz spot + USD→INR.
 * Keeps full precision (no premature rounding).
 */
export function calculateGoldRates({ priceUsdPerOunce, usdToInr, updatedAt = null, updatedAtReadable = null }) {
  const price = Number(priceUsdPerOunce)
  const fx = Number(usdToInr)

  if (!Number.isFinite(price) || price <= 0) {
    throw new Error('Invalid gold price (USD/oz)')
  }
  if (!Number.isFinite(fx) || fx <= 0) {
    throw new Error('Invalid USD→INR rate')
  }

  const usdPerGram = price / TROY_OUNCE_GRAMS
  const inrPerGram24k = usdPerGram * fx
  const inrPerGram22k = inrPerGram24k * KARAT_22_FACTOR
  const inrPerGram18k = inrPerGram24k * KARAT_18_FACTOR
  const inrPer10g24k = inrPerGram24k * 10
  const inrPer10g22k = inrPerGram22k * 10

  return {
    ok: true,
    unavailable: false,
    // Canonical names from the task
    usdPerGram,
    usdToInr: fx,
    inrPerGram24k,
    inrPerGram22k,
    inrPerGram18k,
    inrPer10g24k,
    inrPer10g22k,
    // Aliases used across the existing app
    rate24: inrPerGram24k,
    rate22: inrPerGram22k,
    rate18: inrPerGram18k,
    rate24Per10g: inrPer10g24k,
    rate22Per10g: inrPer10g22k,
    priceUsdPerOunce: price,
    updatedAt,
    updatedAtReadable,
    fetchedAt: new Date().toISOString(),
  }
}

function withTimeout(ms) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ms)
  return { signal: controller.signal, clear: () => clearTimeout(timer) }
}

async function fetchJson(url, signal) {
  const response = await fetch(url, {
    signal,
    headers: { Accept: 'application/json' },
  })
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`)
  }
  return response.json()
}

/**
 * Fetches live XAU USD/oz + Frankfurter USD→INR, with 5-minute memory cache.
 * On failure: returns last cached payload (stale) if any; otherwise unavailable.
 */
export async function fetchLiveGoldRates({ force = false } = {}) {
  const now = Date.now()

  if (!force && memoryCache.data && memoryCache.expiresAt > now) {
    return {
      ...memoryCache.data,
      fromCache: true,
      cacheExpiresAt: new Date(memoryCache.expiresAt).toISOString(),
    }
  }

  const timeout = withTimeout(FETCH_TIMEOUT_MS)

  try {
    const [goldJson, fxJson] = await Promise.all([
      fetchJson(GOLD_URL, timeout.signal),
      fetchJson(FX_URL, timeout.signal),
    ])

    const price = Number(goldJson?.price)
    const usdToInr = Number(fxJson?.rates?.INR)

    if (!Number.isFinite(price) || price <= 0) {
      throw new Error('Gold-API response missing a valid numeric price')
    }
    if (!Number.isFinite(usdToInr) || usdToInr <= 0) {
      throw new Error('Frankfurter response missing rates.INR')
    }

    const payload = {
      ...calculateGoldRates({
        priceUsdPerOunce: price,
        usdToInr,
        updatedAt: goldJson.updatedAt || null,
        updatedAtReadable: goldJson.updatedAtReadable || null,
      }),
      fromCache: false,
      stale: false,
    }

    memoryCache.data = payload
    memoryCache.expiresAt = now + CACHE_TTL_MS

    return {
      ...payload,
      cacheExpiresAt: new Date(memoryCache.expiresAt).toISOString(),
    }
  } catch (error) {
    if (memoryCache.data) {
      return {
        ...memoryCache.data,
        fromCache: true,
        stale: true,
        warning: error.name === 'AbortError' ? 'Request timed out; showing last cached rates.' : error.message,
        cacheExpiresAt: new Date(memoryCache.expiresAt).toISOString(),
      }
    }

    return {
      ok: false,
      unavailable: true,
      fromCache: false,
      stale: false,
      error: error.name === 'AbortError' ? 'timeout' : 'fetch_failed',
      message: error.name === 'AbortError' ? 'Rate request timed out.' : error.message || 'Rate unavailable',
    }
  } finally {
    timeout.clear()
  }
}

export function getCachedGoldRates() {
  if (!memoryCache.data) return null
  return {
    ...memoryCache.data,
    fromCache: true,
    cacheExpiresAt: new Date(memoryCache.expiresAt).toISOString(),
  }
}
