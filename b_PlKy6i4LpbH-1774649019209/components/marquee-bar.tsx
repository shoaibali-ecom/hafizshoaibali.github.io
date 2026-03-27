"use client"

import { motion } from "framer-motion"

const items = [
  "Amazon US",
  "Amazon UK",
  "Amazon EU",
  "Walmart",
  "eBay",
  "TikTok Shop",
  "Helium10",
  "DataDive",
  "Urtasker",
  "iZonefy",
  "Sellerboard",
  "Brand Analytics",
]

export function MarqueeBar() {
  return (
    <section className="relative py-8 overflow-hidden border-y border-[rgba(79,142,247,0.15)] bg-[#0F1729]/50">
      <div className="flex animate-marquee">
        {[...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center gap-8 px-8 whitespace-nowrap">
            <span className="text-[#8B9CC4] text-sm md:text-base font-medium">{item}</span>
            <span className="w-2 h-2 rounded-full bg-[#FF6B35]" />
          </div>
        ))}
      </div>
    </section>
  )
}
