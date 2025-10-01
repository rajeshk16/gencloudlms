import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Flash Offer Banner */}
      <div className="bg-orange-500 py-3 px-4 text-center relative">
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-200"
          aria-label="Close banner"
        >
          ×
        </button>
        <p className="text-sm md:text-base font-medium">
          <Zap className="inline-block w-4 h-4 mr-2" />
          OCTOBER FLASH OFFER: Own GenCloud LMS for just ₹3,25,000 (usually ₹3,65,000). Only 5 licenses left this month!
        </p>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Transform Your Institute with <span className="text-cyan-400">India&apos;s Most Affordable LMS</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              Pay once, own forever. Save ₹2+ lakhs over 5 years. Launch in just 30 days with your brand.
            </p>

            {/* Countdown Timer */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-pink-400">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
                <span className="font-semibold">Offer ends in:</span>
              </div>

              <div className="flex gap-4">
                <div className="bg-slate-700/50 backdrop-blur rounded-lg px-6 py-4 text-center min-w-[80px]">
                  <div className="text-3xl font-bold">30</div>
                  <div className="text-xs text-gray-400 uppercase mt-1">Days</div>
                </div>
                <div className="bg-slate-700/50 backdrop-blur rounded-lg px-6 py-4 text-center min-w-[80px]">
                  <div className="text-3xl font-bold">08</div>
                  <div className="text-xs text-gray-400 uppercase mt-1">Hours</div>
                </div>
                <div className="bg-slate-700/50 backdrop-blur rounded-lg px-6 py-4 text-center min-w-[80px]">
                  <div className="text-3xl font-bold">55</div>
                  <div className="text-xs text-gray-400 uppercase mt-1">Mins</div>
                </div>
                <div className="bg-slate-700/50 backdrop-blur rounded-lg px-6 py-4 text-center min-w-[80px]">
                  <div className="text-3xl font-bold">43</div>
                  <div className="text-xs text-gray-400 uppercase mt-1">Secs</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold px-8"
              >
                <Zap className="w-5 h-5 mr-2" />
                Lock My Offer Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-600 text-white hover:bg-slate-800 bg-transparent"
              >
                Book Free Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-700">
              <div>
                <div className="text-2xl font-bold">50+</div>
                <div className="text-sm text-gray-400">Institutes Trust Us</div>
              </div>
              <div>
                <div className="text-2xl font-bold">20K+</div>
                <div className="text-sm text-gray-400">Active Students</div>
              </div>
              <div>
                <div className="text-2xl font-bold">4.8★</div>
                <div className="text-sm text-gray-400">Customer Rating</div>
              </div>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-slate-800/50 rounded-full px-4 py-2 text-sm">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Mobile Apps Included
              </div>
              <div className="flex items-center gap-2 bg-slate-800/50 rounded-full px-4 py-2 text-sm">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Custom Branding
              </div>
              <div className="flex items-center gap-2 bg-slate-800/50 rounded-full px-4 py-2 text-sm">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                No Hidden Costs
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6">
              <Image
                src="/images/design-mode/image.png"
                alt="GenCloud LMS Dashboard Preview"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
