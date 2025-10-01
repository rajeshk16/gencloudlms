"use client"

import { Button } from "@/components/ui/button"
import { CountdownTimer } from "@/components/countdown-timer"
import { ArrowRight, Sparkles, Play, Pause } from "lucide-react"
import { useState, useEffect, useRef } from "react"

declare global {
  interface Window {
    YT: any
    onYouTubeIframeAPIReady: () => void
  }
}

export function AnimatedHeroSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const playerRef = useRef<any>(null)
  const [playerReady, setPlayerReady] = useState(false)

  const scrollToDemo = () => {
    const element = document.getElementById("demo-form")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  useEffect(() => {
    // Load YouTube API script
    if (!window.YT) {
      const tag = document.createElement("script")
      tag.src = "https://www.youtube.com/iframe_api"
      const firstScriptTag = document.getElementsByTagName("script")[0]
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)
    }

    // Initialize player when API is ready
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player("demo-video", {
        events: {
          onReady: () => setPlayerReady(true),
          onStateChange: (event: any) => {
            // Update playing state based on video state
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true)
            } else if (event.data === window.YT.PlayerState.PAUSED || event.data === window.YT.PlayerState.ENDED) {
              setIsPlaying(false)
            }
          },
        },
      })
    }

    // If API already loaded, initialize player
    if (window.YT && window.YT.Player) {
      window.onYouTubeIframeAPIReady()
    }
  }, [])

  const toggleVideo = () => {
    if (!playerRef.current || !playerReady) return

    if (isPlaying) {
      playerRef.current.pauseVideo()
    } else {
      playerRef.current.playVideo()
    }
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden pt-28 pb-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2 text-sm font-medium">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span>October Flash Offer - Limited Time Only</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Transform Your Institute with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                India&apos;s Most Affordable LMS
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              Pay once, own forever. Save ₹2+ lakhs over 5 years. Launch in just 30 days with your brand.
            </p>

            {/* Countdown Timer */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-pink-400">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-semibold">Offer ends in:</span>
              </div>
              <CountdownTimer />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold px-8 py-6 text-lg group"
                onClick={scrollToDemo}
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Lock My Offer Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-slate-800/50 backdrop-blur-sm border-slate-600 text-white hover:bg-slate-700/50 px-8 py-6 text-lg"
                onClick={scrollToDemo}
              >
                Book Free Demo
              </Button>
            </div>

            {/* Pricing Display */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 space-y-4">
              <div className="text-sm text-slate-400">Starting from</div>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
                  ₹8,999
                </span>
                <span className="text-xl text-slate-400">/month</span>
              </div>
              <div className="text-sm text-cyan-400 font-medium">+ GST</div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-700">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">50+</div>
                  <div className="text-xs text-slate-400">Institutes Trust Us</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">20K+</div>
                  <div className="text-xs text-slate-400">Active Students</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">4.8★</div>
                  <div className="text-xs text-slate-400">Customer Rating</div>
                </div>
              </div>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-green-500/20 border border-green-400/30 rounded-full px-4 py-2 text-sm">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Mobile Apps Included</span>
              </div>
              <div className="flex items-center gap-2 bg-purple-500/20 border border-purple-400/30 rounded-full px-4 py-2 text-sm">
                <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Custom Branding</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-2 text-sm">
                <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>No Hidden Costs</span>
              </div>
            </div>
          </div>

          {/* Right Content - Demo Video */}
          <div className="relative animate-fade-in-up delay-300">
            <div className="relative z-10 group">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <div className="aspect-video bg-slate-800 relative">
                  <iframe
                    id="demo-video"
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/ZFSLAQ-cAy4?si=33x5M7U-vje-wgxd&controls=0&enablejsapi=1"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />

                  {!isPlaying && (
                    <button
                      onClick={toggleVideo}
                      className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-all duration-300 group/btn z-20"
                      aria-label="Play video"
                    >
                      <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center shadow-2xl transform group-hover/btn:scale-110 transition-transform duration-300">
                        <Play className="w-10 h-10 text-white ml-1" fill="white" />
                      </div>
                    </button>
                  )}

                  {isPlaying && (
                    <button
                      onClick={toggleVideo}
                      className="absolute top-4 right-4 w-12 h-12 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center transition-all duration-300 z-20 backdrop-blur-sm"
                      aria-label="Pause video"
                    >
                      <Pause className="w-6 h-6 text-white" fill="white" />
                    </button>
                  )}
                </div>
                <div className="absolute inset-0 rounded-2xl ring-2 ring-blue-500/50 group-hover:ring-cyan-500/70 transition-all duration-300 pointer-events-none" />
              </div>
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-bounce">
                🎥 Watch Demo
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 blur-3xl -z-10 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
