import { useContext } from 'react'
import { GoldRateContext } from '../context/rateContext'

export function useGoldRates() {
  const context = useContext(GoldRateContext)
  if (!context) throw new Error('useGoldRates must be used inside GoldRateProvider')

  const rateFor = (purity) => {
    if (purity === 24) return context.rate24
    if (purity === 18) return context.rate18
    return context.rate22
  }

  return { ...context, rateFor }
}
