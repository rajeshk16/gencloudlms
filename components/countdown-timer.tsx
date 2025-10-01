"use client"

import { useEffect, useState } from "react"

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const targetDate = new Date("2025-10-31T23:59:59").getTime()

    const updateCountdown = () => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      }
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-3 md:gap-4">
      <div className="flex flex-col items-center">
        <div className="bg-slate-700/80 backdrop-blur-sm rounded-xl px-4 py-3 min-w-[70px] border border-slate-600">
          <div className="text-3xl md:text-4xl font-bold text-white">{String(timeLeft.days).padStart(2, "0")}</div>
        </div>
        <div className="text-xs md:text-sm text-slate-300 mt-2 font-medium">DAYS</div>
      </div>

      <div className="flex flex-col items-center">
        <div className="bg-slate-700/80 backdrop-blur-sm rounded-xl px-4 py-3 min-w-[70px] border border-slate-600">
          <div className="text-3xl md:text-4xl font-bold text-white">{String(timeLeft.hours).padStart(2, "0")}</div>
        </div>
        <div className="text-xs md:text-sm text-slate-300 mt-2 font-medium">HOURS</div>
      </div>

      <div className="flex flex-col items-center">
        <div className="bg-slate-700/80 backdrop-blur-sm rounded-xl px-4 py-3 min-w-[70px] border border-slate-600">
          <div className="text-3xl md:text-4xl font-bold text-white">{String(timeLeft.minutes).padStart(2, "0")}</div>
        </div>
        <div className="text-xs md:text-sm text-slate-300 mt-2 font-medium">MINS</div>
      </div>

      <div className="flex flex-col items-center">
        <div className="bg-slate-700/80 backdrop-blur-sm rounded-xl px-4 py-3 min-w-[70px] border border-slate-600">
          <div className="text-3xl md:text-4xl font-bold text-white">{String(timeLeft.seconds).padStart(2, "0")}</div>
        </div>
        <div className="text-xs md:text-sm text-slate-300 mt-2 font-medium">SECS</div>
      </div>
    </div>
  )
}
