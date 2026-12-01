import { useGoldRates } from '../../hooks/useGoldRates'
import { formatMoney, formatUpdatedAtIst } from '../../utils/format'

export default function HeroRateCard() {
  const { rate22, rate24, ratesAvailable, ratesLoading, liveMeta } = useGoldRates()
  const updatedIst = formatUpdatedAtIst(liveMeta?.updatedAt)

  const minis = [
    { label: '22K · per gram', value: ratesAvailable ? formatMoney(rate22) : '—' },
    { label: '24K · per 10g', value: ratesAvailable ? formatMoney(rate24 * 10) : '—' },
  ]

  return (
    <div className="hero-card">
      <div className="card-kicker">Indicative 24K gold price · per gram</div>
      <div className="hero-rate">
        {ratesLoading && !ratesAvailable ? '…' : ratesAvailable ? formatMoney(rate24) : 'Rate unavailable'}{' '}
        {ratesAvailable ? <small>/ gram</small> : null}
      </div>
      <div className="rate-sub">
        {updatedIst
          ? `Indicative rate · Updated ${updatedIst} IST`
          : ratesLoading
            ? 'Indicative rate · Updating…'
            : 'Indicative rate · Update time unavailable'}
      </div>
      {/* OLD: Based on the rate entered below. Verify with a Karimnagar jeweller before purchase. */}
      <div className="hero-mini">
        {minis.map((mini) => (
          <div className="mini" key={mini.label}>
            <span>{mini.label}</span>
            <strong>{mini.value}</strong>
          </div>
        ))}
      </div>
      {/* OLD: Illustrative starting values only. This page does not fetch live market prices. */}
    </div>
  )
}
