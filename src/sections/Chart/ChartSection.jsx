import { lazy, Suspense, useState } from 'react'
import Panel from '../../components/ui/Panel'
import SectionHead from '../../components/ui/SectionHead'
import { purityOptions } from '../../data/quickOptions'
import { useGoldRates } from '../../hooks/useGoldRates'
import ComparePurchase from './ComparePurchase'
import './Chart.css'

const GoldPriceChart = lazy(() => import('./GoldPriceChart'))

export default function ChartSection() {
  const [purity, setPurity] = useState(24)
  const { rate24, rate22, ratesAvailable } = useGoldRates()
  const baseRate = purity === 24 ? rate24 : rate22

  return (
    <section className="section" id="charts">
      <div className="wrap">
        <div className="reveal">
          <SectionHead
            title="Gold price chart & history"
            subtitle="Illustrative movement scaled to today’s indicative rate — not a historical archive."
          />
        </div>
        <div className="info-grid">
          <Panel className="chart-box reveal">
            <div className="chart-head">
              <div>
                <h3>Gold price movement</h3>
                <p>Illustrative trend — not actual historical prices</p>
              </div>
              <select
                className="chart-filter"
                aria-label="Chart purity"
                value={purity}
                onChange={(e) => setPurity(Number(e.target.value))}
              >
                {purityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="chart-trend-label" role="note">
              Illustrative trend — not actual historical prices
            </div>
            <Suspense fallback={<div className="chart-wrap" />}>
              {ratesAvailable ? (
                <GoldPriceChart purity={purity} baseRate={baseRate} />
              ) : (
                <div className="chart-unavailable">Rate unavailable — chart paused until live rates load.</div>
              )}
            </Suspense>
            {/* OLD: Replace the sample chart series with verified daily Karimnagar or benchmark prices before publishing. */}
            <div className="chart-disclaimer">
              Illustrative trend scaled from the current live indicative rate. Not actual historical market closes.
            </div>
          </Panel>
          <div className="reveal">
            <ComparePurchase />
          </div>
        </div>
      </div>
    </section>
  )
}
