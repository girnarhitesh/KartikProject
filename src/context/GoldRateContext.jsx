import { useEffect, useMemo, useState } from 'react'
import { CACHE_TTL_MS, fetchLiveGoldRates } from '../utils/goldRates'
import { todayIso } from '../utils/format'
import { GoldRateContext } from './rateContext'

// OLD STATIC RATE — replaced by live gold-api.com rate
// const INITIAL_RATE_24 = 7500
// const INITIAL_RATE_22 = 6875

export function GoldRateProvider({ children }) {
  const [rate24, setRate24] = useState(null)
  const [rate22, setRate22] = useState(null)
  const [rate18, setRate18] = useState(null)
  const [rateDate, setRateDate] = useState(todayIso)
  const [liveMeta, setLiveMeta] = useState(null)
  const [rateSource, setRateSource] = useState('loading')
  const [ratesLoading, setRatesLoading] = useState(true)
  const [ratesError, setRatesError] = useState(null)
  const [ratesAvailable, setRatesAvailable] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function loadLiveRates() {
      try {
        // OLD: server middleware path (APIVerve) — replaced by client gold-api.com + Frankfurter
        // const response = await fetch('/api/gold-rate')
        // const data = await response.json()
        const data = await fetchLiveGoldRates()

        if (cancelled) return

        if (!data?.ok || data.unavailable || typeof data.rate24 !== 'number' || typeof data.rate22 !== 'number') {
          setRatesAvailable(false)
          setRateSource('unavailable')
          setRatesError(data?.message || 'Rate unavailable')
          return
        }

        setRate24(data.rate24)
        setRate22(data.rate22)
        setRate18(typeof data.rate18 === 'number' ? data.rate18 : null)
        if (data.updatedAt) {
          setRateDate(String(data.updatedAt).slice(0, 10))
        }
        setLiveMeta(data)
        setRatesAvailable(true)
        setRateSource(data.fromCache ? 'cache' : 'live')
        setRatesError(data.warning || null)
      } catch (error) {
        if (!cancelled) {
          setRatesAvailable(false)
          setRateSource('unavailable')
          setRatesError(error.message || 'Rate unavailable')
        }
      } finally {
        if (!cancelled) setRatesLoading(false)
      }
    }

    loadLiveRates()
    const timer = window.setInterval(loadLiveRates, CACHE_TTL_MS)

    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [])

  const applyManualRate24 = (value) => {
    setRate24(value)
    setRatesAvailable(Number.isFinite(Number(value)) && Number(value) > 0)
    setRateSource('manual')
  }

  const applyManualRate22 = (value) => {
    setRate22(value)
    setRatesAvailable(Number.isFinite(Number(value)) && Number(value) > 0)
    setRateSource('manual')
  }

  const value = useMemo(
    () => ({
      rate24,
      rate22,
      rate18,
      rateDate,
      setRate24: applyManualRate24,
      setRate22: applyManualRate22,
      setRateDate,
      liveMeta,
      rateSource,
      ratesLoading,
      ratesError,
      ratesAvailable,
    }),
    [rate24, rate22, rate18, rateDate, liveMeta, rateSource, ratesLoading, ratesError, ratesAvailable],
  )

  return <GoldRateContext.Provider value={value}>{children}</GoldRateContext.Provider>
}
