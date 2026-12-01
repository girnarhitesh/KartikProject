export const chartLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const chartMultipliers = [0.82, 0.85, 0.83, 0.89, 0.91, 0.88, 0.94, 0.97, 0.95, 1.01, 0.99, 1]

// OLD STATIC RATE — replaced by live gold-api.com rate (passed in as baseRate)
// const chartBases = { 22: 6875, 24: 7500 }

/**
 * Builds an ILLUSTRATIVE series scaled to the current live rate.
 * Not actual historical prices — UI must label it as illustrative.
 */
export const getChartSeries = (purity, baseRate) => {
  // const base = purity === 24 ? chartBases[24] : chartBases[22]
  const fallback = purity === 24 ? 7500 : 6875 // OLD STATIC RATE fallback only if live base missing
  const base = Number(baseRate)
  const resolved = Number.isFinite(base) && base > 0 ? base : fallback
  return chartMultipliers.map((m) => resolved * m)
}
