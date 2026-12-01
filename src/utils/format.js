export const formatMoney = (n) => {
  const value = Number(n)
  if (!Number.isFinite(value)) return '—'
  return (
    '₹' +
    value.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  )
}

export const formatGrams = (n) => {
  const value = Number(n)
  if (!Number.isFinite(value)) return '—'
  return value.toLocaleString('en-IN', { maximumFractionDigits: 3 }) + ' g'
}

export const formatTodayShort = (date = new Date()) =>
  date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export const formatIsoDate = (iso) => {
  if (!iso) return '—'
  const value = String(iso).length <= 10 ? `${iso}T00:00:00` : iso
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })
}

/** Formats an ISO timestamp in Asia/Kolkata (IST). */
export const formatUpdatedAtIst = (iso) => {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

export const todayIso = () => new Date().toISOString().slice(0, 10)

export const toAmount = (value) => Math.max(0, Number(value) || 0)
