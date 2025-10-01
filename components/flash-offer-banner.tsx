"use client"

import { X } from "lucide-react"
import { useState } from "react"

export function FlashOfferBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="relative bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 text-white py-3 px-4 animate-fade-in">
      <div className="container mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-1">
          <span className="text-xl animate-bounce">🔥</span>
          <p className="text-sm md:text-base font-semibold text-balance">
            <span className="hidden sm:inline">OCTOBER FLASH OFFER: </span>
            Own GenCloud LMS for just ₹3,25,000 (usually ₹3,65,000). Only 5 licenses left this month!
          </p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-white hover:bg-white/20 rounded-full p-1 transition-colors flex-shrink-0"
          aria-label="Close banner"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
