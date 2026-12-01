import { useEffect, useState } from 'react'
import Field from '../../components/ui/Field'
import Panel from '../../components/ui/Panel'
import { useGoldRates } from '../../hooks/useGoldRates'
import { formatIsoDate, formatUpdatedAtIst, toAmount } from '../../utils/format'

export default function RateControls() {
  const {
    rate24,
    rate22,
    rateDate,
    setRate24,
    setRate22,
    setRateDate,
    rateSource,
    ratesLoading,
    ratesError,
    ratesAvailable,
    liveMeta,
  } = useGoldRates()
  const [price24, setPrice24] = useState(rate24 != null ? String(rate24) : '')
  const [price22, setPrice22] = useState(rate22 != null ? String(rate22) : '')

  useEffect(() => {
    if (rate24 != null) setPrice24(String(rate24))
    if (rate22 != null) setPrice22(String(rate22))
  }, [rate24, rate22])

  const handle24 = (value) => {
    setPrice24(value)
    setRate24(toAmount(value))
  }

  const handle22 = (value) => {
    setPrice22(value)
    setRate22(toAmount(value))
  }

  // OLD manual-only status (kept for reference):
  // const updatedText = rateDate
  //   ? `Rate date selected: ${formatIsoDate(rateDate)}. Entered manually. Verify with a local jeweller.`
  //   : 'Enter the date on which these rates were verified. Prices vary by seller and time.'

  const updatedIst = formatUpdatedAtIst(liveMeta?.updatedAt)
  let updatedText = 'Enter the date on which these rates were verified. Prices vary by seller and time.'

  if (ratesLoading) {
    updatedText = 'Loading live indicative gold rates…'
  } else if (!ratesAvailable) {
    updatedText = 'Rate unavailable. Check your connection and try again shortly.'
  } else if (rateSource === 'live' || rateSource === 'cache') {
    const cacheNote = rateSource === 'cache' ? ' (cached up to 5 min)' : ''
    updatedText = updatedIst
      ? `Last updated: ${updatedIst} IST${cacheNote}.`
      : `Live indicative spot rate${cacheNote}. Rate date: ${formatIsoDate(rateDate)}.`
  } else if (rateDate) {
    updatedText = `Rate date selected: ${formatIsoDate(rateDate)}. Entered manually. Verify with a local jeweller.`
  }

  if (ratesError) {
    updatedText = `${updatedText} Note: ${ratesError}`
  }

  return (
    <>
      <Panel className="rate-controls">
        <Field
          id="price24"
          label="24K rate per gram (₹)"
          min="1"
          step="0.01"
          value={price24}
          onChange={handle24}
          disabled={!ratesAvailable && ratesLoading}
        />
        <Field
          id="price22"
          label="22K rate per gram (₹)"
          min="1"
          step="0.01"
          value={price22}
          onChange={handle22}
          disabled={!ratesAvailable && ratesLoading}
        />
        <Field id="rateDate" label="Rate date" type="date" value={rateDate} onChange={setRateDate} />
      </Panel>
      <div className="updated">{updatedText}</div>
      <p className="rate-spot-note">
        Indicative international spot price; excludes import duty, GST and making charges.
      </p>
    </>
  )
}
