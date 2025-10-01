"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function OwnershipPlansSection() {
  const scrollToDemoForm = () => {
    const demoSection = document.querySelector("section:has(form)")
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-4">
          <span className="inline-block bg-yellow-100 text-yellow-800 text-sm font-semibold px-4 py-1 rounded-full mb-4">
            WHITE LABEL SOLUTIONS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">One-Time Ownership Plans</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Own your LMS forever with your own custom domain</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
          {/* White Label Basic */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">BASIC</span>
            </div>
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
              <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">White Label Basic</h3>
            <p className="text-sm text-gray-600 mb-6">Full ownership with complete customization</p>

            <div className="mb-6">
              <div className="text-gray-400 line-through text-lg">₹3,65,000</div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900">₹3,25,000</span>
              </div>
              <div className="text-sm text-gray-500 mt-1">+ GST (One-time payment)</div>
              <div className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mt-2">
                💰 Save ₹40,000 today!
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                "Complete source code ownership",
                "Full customization rights",
                "Android white label app",
                "Your own custom domain",
                "Unlimited students",
                "Lifetime platform ownership",
                "6 Month free support & updates",
                "Payment gateway setup",
                "Initial setup & deployment",
                "Complete branding control",
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={scrollToDemoForm}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              Get Started
            </Button>
          </div>

          {/* White Label Pro - Premium */}
          <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl border-2 border-yellow-500 p-8 relative hover:shadow-2xl transition-shadow">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-yellow-500 text-gray-900 text-xs font-bold px-4 py-1 rounded-full">RECOMMENDED</span>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full">PRO</span>
            </div>
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-500 rounded-lg mb-4">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path
                  fillRule="evenodd"
                  d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">White Label Pro</h3>
            <p className="text-sm text-gray-600 mb-6">Enterprise-grade white label solution</p>

            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900">₹6,65,000</span>
              </div>
              <div className="text-sm text-gray-500 mt-1">+ GST (One-time payment)</div>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                "Complete source code ownership",
                "Full customization rights",
                "Android & iOS white label apps",
                "Your own custom domain",
                "Unlimited students",
                "Lifetime platform ownership",
                "1 year free support & updates",
                "Payment gateway setup",
                "Initial setup & deployment",
                "Complete branding control",
                "Priority support",
                "Custom feature development",
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={scrollToDemoForm}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold"
            >
              Get Started
            </Button>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
            <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            White Label plans include lifetime ownership with no recurring fees
          </p>
        </div>
      </div>
    </section>
  )
}
