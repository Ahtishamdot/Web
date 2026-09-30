import { useState } from 'react'
import { faqs } from '../data.js'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="py-5 bg-light border-top" id="faq">
      <div className="container" style={{ maxWidth: 800 }}>
        <h2 className="mb-4 fw-bold text-center">Frequently Asked Questions</h2>

        <div className="accordion shadow-sm">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i
            const isLast = i === faqs.length - 1
            return (
              <div
                key={item.q}
                className={`accordion-item border-0 ${isLast ? '' : 'border-bottom'}`}
              >
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button fw-bold ${isOpen ? '' : 'collapsed'}`}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    {item.q}
                  </button>
                </h2>
                <div className={`accordion-collapse collapse ${isOpen ? 'show' : ''}`}>
                  <div className="accordion-body text-secondary">{item.a}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
