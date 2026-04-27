'use client'

import { useState } from 'react'
import { ChevronDown, Phone } from 'lucide-react'

const faqs = [
  {
    question: 'How much does a plumber cost in Dallas?',
    answer: 'Plumbing costs in Dallas vary based on the service needed. Emergency calls typically range from $150-$350, while routine services like drain cleaning start at $99. We offer free estimates over the phone and transparent pricing before work begins. There are no hidden fees or overtime charges, even for nights and weekends.',
  },
  {
    question: 'Do you offer 24/7 emergency plumbing service in Texas?',
    answer: 'Yes! We provide 24/7 emergency plumbing services throughout Dallas, Fort Worth, Arlington, and all of Texas. Our plumbers are available nights, weekends, and holidays. We guarantee arrival within 60 minutes for emergencies and never charge overtime rates. Call us anytime at (214) 524-9869.',
  },
  {
    question: 'How quickly can you respond to a plumbing emergency?',
    answer: 'Our average response time in the Dallas/Fort Worth area is 45 minutes. We have plumbers stationed throughout the DFW metroplex, so we can reach most locations within an hour. For critical emergencies like flooding or gas leaks, we prioritize immediate response. Call us and we\'ll give you an exact ETA.',
  },
  {
    question: 'Are you licensed and insured?',
    answer: 'Absolutely. Every plumber on our team is fully licensed by the Texas State Board of Plumbing Examiners, bonded, and insured. We carry $2 million in liability insurance to protect your home, and all our work is guaranteed.',
  },
  {
    question: 'Do you offer free estimates?',
    answer: 'Yes! We offer free phone estimates for all services. If we need to come to your home for a more accurate quote, that visit is also free. We\'ll diagnose the problem, explain your options, and provide upfront pricing before any work begins. No surprises, no obligation.',
  },
  {
    question: 'What areas of Texas do you serve?',
    answer: 'We serve all of the DFW metroplex including: Dallas, Fort Worth, Arlington, Plano, Irving, Garland, Frisco, McKinney, Grand Prairie, Carrollton, and surrounding areas. If you\'re in North Texas, we can reach you!',
  },
  {
    question: 'Do you guarantee your work?',
    answer: 'Yes! All our work is backed by our 100% satisfaction guarantee. We warranty parts for 1 year and labor for 90 days. If anything goes wrong due to our workmanship, we\'ll fix it for free. We also offer maintenance plans to keep your plumbing in top condition and prevent future issues.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover), cash, checks, and offer flexible financing options for larger jobs. Payment is due upon completion of work. We also offer senior discounts and first-time customer specials—ask about our current offers when you call!',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-padding bg-green-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-green-100 text-green-600 font-semibold rounded-full text-sm mb-4">
            FAQ
          </span>
          <h2 className="heading-2 text-foreground mb-4">
            Frequently Asked Questions About Our Dallas Plumbing Services
          </h2>
          <p className="text-lg text-gray-600">
            Got questions? We have answers. If you don&apos;t find what you&apos;re looking for, call us.
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-gray-50 transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-green-600 flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5 animate-fade-in">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center bg-green-600 rounded-2xl p-8">
            <h3 className="heading-3 text-white mb-4">
              Still Have Questions?
            </h3>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              Our plumbing experts are standing by 24/7 to answer any questions about your plumbing needs.
            </p>
            <a
              href="tel:+12145249869"
              className="inline-flex items-center gap-3 bg-white text-green-600 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call (214) 524-9869
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}