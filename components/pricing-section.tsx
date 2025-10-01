"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function PricingSection() {
  const scrollToDemo = () => {
    const demoSection = document.getElementById("demo-form")
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-4">
          <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1 rounded-full mb-4">
            SUBSCRIPTION PLANS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Flexible Subscription Options</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Choose a plan that fits your timeline and budget</p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mt-12">
          {/* Monthly Plan */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-lg mb-4">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 7H7v6h6V7z" />
                <path
                  fillRule="evenodd"
                  d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Monthly</h3>
            <p className="text-sm text-gray-600 mb-4">Perfect for getting started</p>
            <div className="mb-6">
              <div className="text-3xl font-bold text-gray-900">₹8,999</div>
              <div className="text-sm text-gray-500">+ GST (per month)</div>
            </div>
            <ul className="space-y-3 mb-6">
              {[
                "Up to 500 active students",
                "Android app only",
                "Basic custom branding",
                "Basic reports & analytics",
                "Email support",
                "Core feature updates",
                "Zoom/Jitsi integration",
                "India UPI payments",
                "Certificate builder",
                "2 admin users",
                "Standard cloud storage",
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button onClick={scrollToDemo} className="w-full bg-green-600 hover:bg-green-700 text-white">
              Get Started
            </Button>
          </div>

          {/* 3 Months Plan - Popular */}
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl border-2 border-blue-500 p-6 relative hover:shadow-xl transition-shadow">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-full">POPULAR</span>
            </div>
            <div className="flex items-center justify-center w-12 h-12 bg-blue-500 rounded-lg mb-4">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">3 Months</h3>
            <p className="text-sm text-gray-600 mb-4">Best for trial & testing</p>
            <div className="mb-6">
              <div className="text-3xl font-bold text-gray-900">₹25,999</div>
              <div className="text-sm text-gray-500">+ GST (for 3 months)</div>
            </div>
            <ul className="space-y-3 mb-6">
              {[
                "Up to 1000 active students",
                "Android apps",
                "Advanced custom branding",
                "Advanced analytics dashboard",
                "Priority email/chat support",
                "Core + new feature updates",
                "Zoom/Jitsi + payment gateway",
                "UPI, cards, wallets",
                "Certificate builder",
                "5 admin users",
                "2x storage capacity",
                "Onboarding assistance pack",
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button onClick={scrollToDemo} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              Get Started
            </Button>
          </div>

          {/* 6 Months Plan */}
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
              <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path
                  fillRule="evenodd"
                  d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">6 Months</h3>
            <p className="text-sm text-gray-600 mb-4">Great value for growing institutes</p>
            <div className="mb-6">
              <div className="text-3xl font-bold text-gray-900">₹52,999</div>
              <div className="text-sm text-gray-500">+ GST (for 6 months)</div>
            </div>
            <ul className="space-y-3 mb-6">
              {[
                "Up to 1500 active students",
                "Android app only",
                "Advanced custom branding",
                "Advanced analytics dashboard",
                "24/7 chat support",
                "Core + feature updates",
                "All integrations included",
                "UPI, cards, wallets",
                "Certificate builder",
                "10 admin users",
                "3x storage capacity",
                "Free setup & onboarding",
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button onClick={scrollToDemo} className="w-full bg-green-600 hover:bg-green-700 text-white">
              Get Started
            </Button>
          </div>

          {/* Yearly Plan - Best Value */}
          <div className="bg-white rounded-2xl border-2 border-yellow-500 p-6 relative hover:shadow-xl transition-shadow">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-yellow-500 text-gray-900 text-xs font-bold px-4 py-1 rounded-full">BEST VALUE</span>
            </div>
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mb-4">
              <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path
                  fillRule="evenodd"
                  d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Yearly</h3>
            <p className="text-sm text-gray-600 mb-4">Maximum value & benefits</p>
            <div className="mb-6">
              <div className="text-3xl font-bold text-gray-900">₹85,999</div>
              <div className="text-sm text-gray-500">+ GST (for 12 months)</div>
            </div>
            <ul className="space-y-3 mb-6">
              {[
                "Up to 3000 active students",
                "Android apps",
                "Full white-label branding",
                "Pro analytics + custom reports",
                "24/7 chat + phone support",
                "All updates & new modules",
                "Full integration suite",
                "UPI, cards, wallets, Stripe, PayPal",
                "Certificate builder",
                "Unlimited admin users",
                "3x storage capacity",
                "Free setup, onboarding & migration",
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button onClick={scrollToDemo} className="w-full bg-green-600 hover:bg-green-700 text-white">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
