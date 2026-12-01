import { useState } from 'react'
import Field from '../../components/ui/Field'
import Panel from '../../components/ui/Panel'
import QuickPicks from '../../components/ui/QuickPicks'
import ResultBox from '../../components/ui/ResultBox'
import SegmentedControl from '../../components/ui/SegmentedControl'
import { MIN_BUDGET, purityOptions, quickBudgets } from '../../data/quickOptions'
import { useGoldRates } from '../../hooks/useGoldRates'
import { formatGrams, formatMoney, toAmount } from '../../utils/format'

export default function MoneyToGold({ defaultPurity = 24, defaultBudget = MIN_BUDGET }) {
  const { rateFor, ratesAvailable } = useGoldRates()
  const [purity, setPurity] = useState(defaultPurity)
  const [budget, setBudget] = useState(String(defaultBudget))

  const amount = Math.max(toAmount(budget), MIN_BUDGET)
  const rate = rateFor(purity)
  const grams = ratesAvailable && rate ? amount / rate : null

  const clampBudget = () => {
    if (toAmount(budget) < MIN_BUDGET) setBudget(String(MIN_BUDGET))
  }

  return (
    <Panel className="calc-box">
      <div className="calc-title">1. Money → Gold quantity</div>
      <div className="calc-desc">Enter how much you want to spend and see the approximate gold you can buy.</div>
      <SegmentedControl options={purityOptions} value={purity} onChange={setPurity} />
      <Field
        id="budget"
        label="Your budget (₹)"
        min={MIN_BUDGET}
        step="1"
        placeholder="e.g. 50000"
        value={budget}
        onChange={setBudget}
        onBlur={clampBudget}
      />
      <QuickPicks options={quickBudgets} onPick={(value) => setBudget(String(value))} />
      <ResultBox
        label="Approximate gold quantity"
        value={grams == null ? 'Rate unavailable' : formatGrams(grams)}
        detail={
          grams == null
            ? 'Live gold rate is unavailable right now.'
            : `At ${formatMoney(rate)} per gram for ${purity}K, before making charges and taxes.`
        }
        rows={[
          { label: 'Gold value', value: formatMoney(amount) },
          { label: 'Approx. quantity', value: grams == null ? '—' : formatGrams(grams) },
        ]}
      />
    </Panel>
  )
}
