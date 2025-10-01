"use client"

import { useState } from "react"

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "How quickly will my subscription be activated?",
      answer:
        "Your subscription will be activated within 24-48 hours after payment confirmation. Our team will set up your account and provide login credentials along with onboarding documentation.",
    },
    {
      question: "What kind of support do you provide after purchase?",
      answer:
        "We provide comprehensive support including email and chat support for all plans, phone support for yearly plans, complete documentation, video tutorials, and regular training webinars. White label plans include dedicated support channels.",
    },
    {
      question: "Can I customize the LMS to match my brand?",
      answer:
        "Yes! All plans include branding customization. Subscription plans allow logo, colors, and domain customization. White label plans provide complete source code access for unlimited customization including features, UI/UX, and integrations.",
    },
    {
      question: "Is my data secure with GenCloud LMS?",
      answer:
        "Absolutely. We use enterprise-grade security with SSL encryption, regular backups, secure cloud infrastructure, and comply with data protection regulations. White label plans can be hosted on your own servers for complete data control.",
    },
    {
      question: "What if I need more features in the future?",
      answer:
        "We regularly release new features and updates. Subscription plans receive all updates automatically. White label plans get free updates for the first year, and you can request custom feature development at additional cost.",
    },
    {
      question: "Is the October price guaranteed?",
      answer:
        "Yes, the October flash offer price of ₹3,25,000 is guaranteed only for this month. After October, the price will return to ₹3,65,000. Lock in your savings by purchasing before the month ends.",
    },
    {
      question: "How long does it take to set up and go live with White Label solution?",
      answer:
        "The complete setup process takes 30 days from contract signing to go-live. This includes customization, data migration, training, testing, and deployment. We handle everything so you can focus on your business.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600 flex items-center justify-center gap-2">
            <svg className="w-5 h-5 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                clipRule="evenodd"
              />
            </svg>
            Everything you need to know about GenCloud LMS
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-8">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && <div className="px-6 pb-5 text-gray-600 leading-relaxed">{faq.answer}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
