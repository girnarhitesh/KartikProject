import { formatMoney } from '../utils/format'

/** @param {{ rate24?: number | null, rate22?: number | null }} rates */
export function buildFaqs({ rate24 = null, rate22 = null } = {}) {
  const money = (n) => (Number.isFinite(Number(n)) ? formatMoney(n) : '—')
  const r24 = money(rate24)
  const r22 = money(rate22)
  const r24x10 = money(Number.isFinite(Number(rate24)) ? rate24 * 10 : null)
  const r22x10 = money(Number.isFinite(Number(rate22)) ? rate22 * 10 : null)
  const r24x12 = money(Number.isFinite(Number(rate24)) ? rate24 * 12 : null)
  const r22x12 = money(Number.isFinite(Number(rate22)) ? rate22 * 12 : null)

  return [
    {
      question: "What is today's gold rate in Karimnagar?",
      answer: `Today's gold rate in Karimnagar is updated daily on this page. The current 24 carat rate is ${r24} per gram and the 22 carat rate is ${r22} per gram. Rates change with international gold prices, the dollar-rupee exchange rate, import duty and local demand.`,
    },
    {
      question: "What is today's 24 carat gold rate in Karimnagar?",
      answer: `The 24 carat gold rate in Karimnagar today is ${r24} per gram (${r24x10} for 10 grams). 24K gold is 99.9% pure, so it is mostly bought as coins, bars and biscuits for investment.`,
    },
    {
      question: 'What is the 22 carat gold rate in Karimnagar today?',
      answer: `The 22 carat gold rate in Karimnagar today is ${r22} per gram. 22K gold is about 91.6% pure and is the standard choice for jewellery, because the added metals make it stronger and more durable.`,
    },
    {
      question: "What is today's gold rate in Karimnagar for 10 grams?",
      answer: `Today's gold rate for 10 grams in Karimnagar is ${r24x10} for 24K and ${r22x10} for 22K. You can also enter any weight in our gold rate calculator to get an instant price.`,
    },
    {
      question: 'What is the gold rate in Karimnagar for 12 grams today?',
      answer: `To find the price of 12 grams, multiply today's per-gram rate by 12. For example, 12 grams of 24K gold costs ${r24x12}, and 12 grams of 22K gold costs ${r22x12}. The calculator does this automatically.`,
    },
    {
      question: "What is today's gold price in Karimnagar per gram?",
      answer: `Gold price today in Karimnagar is ${r24} per gram for 24K and ${r22} per gram for 22K. Prices are shown per gram, 8 grams (1 sovereign) and 10 grams for easy comparison.`,
    },
    {
      question: 'Why does the gold rate differ between Karimnagar and other cities?',
      answer:
        'Gold rates can vary slightly from city to city because of local demand, transport costs, taxes and jeweller margins. Karimnagar rates generally stay close to Hyderabad and other Telangana cities, but can differ by a small amount.',
    },
    {
      question: 'What is the difference between 24 carat and 22 carat gold?',
      answer:
        '24K gold is 99.9% pure and best for investment (coins and bars). 22K gold has about 91.6% gold mixed with metals like copper and silver, which makes it suitable for jewellery. This is why the 24 carat gold rate in Karimnagar is higher than the 22 carat rate.',
    },
    {
      question: 'Does the gold rate in Karimnagar include GST and making charges?',
      answer:
        'No. The rate shown is the base price of gold per gram. When you buy jewellery, you pay extra for making charges (wastage) and 3% GST on the gold value, plus GST on making charges. Use our calculator to estimate the final bill.',
    },
    {
      question: 'How often is the gold rate in Karimnagar updated?',
      answer:
        'Our gold rate in Karimnagar, Telangana is updated every day, usually in the morning. Rates can change again during the day, so confirm the final price with your jeweller before buying.',
    },
    {
      question: 'How do I calculate the gold price for any weight?',
      answer:
        "Use our gold rate calculator. Choose 24K or 22K, enter the weight in grams, and it multiplies by today's Karimnagar rate. You can add making charges and GST for the full jewellery price.",
    },
  ]
}

// OLD STATIC RATE — replaced by live gold-api.com rate
// export const faqs = buildFaqs({ rate24: 7500, rate22: 6875 })
// Prefer buildFaqs({ rate24, rate22 }) with live context rates.
export const faqs = buildFaqs({ rate24: null, rate22: null })
