export const MIN_BUDGET = 50000

export const quickBudgets = [
  { value: 50000, label: '₹50,000' },
  { value: 100000, label: '₹1 Lakh' },
  { value: 200000, label: '₹2 Lakhs' },
  { value: 500000, label: '₹5 Lakhs' },
]

export const quickQuantities = [1, 5, 10, 50, 100].map((g) => ({ value: g, label: `${g}g` }))

export const tableQuantities = [1, 5, 10, 20, 50, 100]

export const purityOptions = [
  { value: 24, label: '24K Gold' },
  { value: 22, label: '22K Gold' },
]
