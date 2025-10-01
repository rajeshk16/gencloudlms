"use client"

import { X } from "lucide-react"
import { useEffect, useState } from "react"

export function FlashOfferPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Show popup on first visit
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 1000) // Show after 1 second of page load

    // Set up recurring popup every 3 minutes
    const interval = setInterval(
      () => {
        setIsOpen(true)
      },
      3 * 60 * 1000,
    ) // 3 minutes in milliseconds

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [])

  const handleClose = () => {
    setIsOpen(false)
  }

  const handleBookDemo = () => {
    setIsOpen(false)
    // Scroll to demo form
    const demoSection = document.getElementById("book-demo")
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-in fade-in duration-200"
        onClick={handleClose}
      />

      {/* Popup Modal */}
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg animate-in zoom-in-95 duration-200">
        <div className="relative bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 rounded-2xl shadow-2xl mx-4 overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16 blur-3xl" />

          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full p-2 transition-all hover:rotate-90 duration-300 z-10"
            aria-label="Close popup"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Content */}
          <div className="relative p-8 text-white text-center">
            {/* Fire emoji with animation */}
            <div className="text-6xl mb-4 animate-bounce">🔥</div>

            {/* Title */}
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-balance">OCTOBER FLASH OFFER!</h2>

            {/* Offer details */}
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 mb-6">
              <p className="text-lg md:text-xl font-semibold mb-2">Own GenCloud LMS for just</p>
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="text-3xl md:text-4xl font-bold">₹3,25,000</span>
              </div>
              <p className="text-sm md:text-base opacity-90 line-through">Usually ₹3,65,000</p>
              <div className="mt-4 inline-block bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full">
                <p className="text-sm font-semibold">⚡ Only 5 licenses left this month!</p>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleBookDemo}
              className="w-full bg-white text-orange-600 hover:bg-orange-50 font-bold py-4 px-8 rounded-xl transition-all hover:scale-105 hover:shadow-xl duration-200"
            >
              Book Your Demo Now
            </button>

            <p className="text-xs mt-4 opacity-75">Limited time offer • Pay once, own forever</p>
          </div>
        </div>
      </div>
    </>
  )
}
