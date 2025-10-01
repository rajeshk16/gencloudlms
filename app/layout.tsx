import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { FlashOfferPopup } from "@/components/flash-offer-popup"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "GenCloud AI - India's Most Affordable LMS | October Flash Offer",
  description:
    "Transform your institute with GenCloud LMS. Pay once, own forever. Save ₹2+ lakhs over 5 years. Limited time October offer - Only 5 licenses left!",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="pt-20">
        <Header />
        {children}
        <FlashOfferPopup />
      </body>
    </html>
  )
}
