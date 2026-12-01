import SectionHead from '../../components/ui/SectionHead'
import { buildFaqs } from '../../data/faqs'
import { useGoldRates } from '../../hooks/useGoldRates'
import FaqCard from './FaqCard'
import './Faq.css'

export default function FaqSection({ items }) {
  const { rate24, rate22, ratesAvailable } = useGoldRates()
  const faqItems = items || buildFaqs({ rate24: ratesAvailable ? rate24 : null, rate22: ratesAvailable ? rate22 : null })

  return (
    <section className="section" id="faq">
      <div className="wrap">
        <div className="reveal">
          <SectionHead title="Gold buying guide" subtitle="Quick answers to common gold-rate questions in Karimnagar." />
        </div>
        <div className="faqs">
          {faqItems.map((faq) => (
            <div className="reveal" key={faq.question}>
              <FaqCard question={faq.question} answer={faq.answer} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
