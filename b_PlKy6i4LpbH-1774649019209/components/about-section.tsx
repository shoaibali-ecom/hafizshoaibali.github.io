"use client"

import { motion } from "framer-motion"
import { Phone, MessageCircle, Mail, Linkedin, MapPin } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+92 308 3730001",
    href: "tel:+923083730001",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+1 (631) 5955115",
    href: "https://wa.me/16315955115",
  },
  {
    icon: Mail,
    label: "Email",
    value: "shoaibali.hafiz@gmail.com",
    href: "mailto:shoaibali.hafiz@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/shoaibali-ecommerce",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Rawalpindi, Punjab, Pakistan",
    href: null,
  },
]

const languages = [
  { name: "Urdu", level: "Native" },
  { name: "English", level: "Full Professional" },
  { name: "Arabic", level: "Conversational" },
  { name: "Hindi", level: "Conversational" },
  { name: "Punjabi", level: "Fluent" },
]

const marketplaces = [
  "Amazon US",
  "Amazon CA",
  "Amazon UK",
  "Amazon EU",
  "Walmart",
  "eBay",
  "TikTok Shop",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-syne)] text-3xl md:text-4xl font-bold text-[#F0F4FF] mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Photo & Contact */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Avatar */}
            <div className="flex justify-center lg:justify-start">
              <motion.div
                className="relative w-48 h-48 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#F7C948] p-1"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(255, 107, 53, 0.4)",
                    "0 0 40px rgba(255, 107, 53, 0.6)",
                    "0 0 20px rgba(255, 107, 53, 0.4)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-full h-full rounded-full bg-[#131D35] flex items-center justify-center">
                  <span className="font-[family-name:var(--font-syne)] text-5xl font-bold gradient-text">
                    HSA
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Contact Cards */}
            <div className="space-y-3">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 p-4 rounded-xl bg-[#131D35]/60 border border-[rgba(79,142,247,0.15)] hover:border-[#FF6B35]/50 hover:translate-y-[-2px] hover:shadow-[0_0_20px_rgba(255,107,53,0.2)] transition-all"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#FF6B35]/10 flex items-center justify-center">
                        <item.icon size={20} className="text-[#FF6B35]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#8B9CC4]">{item.label}</p>
                        <p className="text-[#F0F4FF] font-medium">{item.value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-[#131D35]/60 border border-[rgba(79,142,247,0.15)]">
                      <div className="w-10 h-10 rounded-lg bg-[#FF6B35]/10 flex items-center justify-center">
                        <item.icon size={20} className="text-[#FF6B35]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#8B9CC4]">{item.label}</p>
                        <p className="text-[#F0F4FF] font-medium">{item.value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Bio & Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-[#8B9CC4] leading-relaxed">
                Senior Amazon Brand Manager with <span className="text-[#FF6B35] font-semibold">7 years of agency-side experience</span> scaling 7-figure and high 6-figure brands across Amazon US, UK and EU marketplaces.
              </p>
              <p className="text-lg text-[#8B9CC4] leading-relaxed mt-4">
                Proven operator across the full growth stack — <span className="text-[#F0F4FF]">PPC architecture, SQPR-driven organic ranking, listing conversion optimization, pricing strategy, P&L management and catalog health</span> — coordinated into unified brand growth execution.
              </p>
              <p className="text-lg text-[#8B9CC4] leading-relaxed mt-4">
                Built and managed an active portfolio of <span className="text-[#F7C948] font-semibold">12+ simultaneous brands</span> at Urtasker, one of Amazon&apos;s most recognized full-service agencies, including brands generating <span className="text-[#F7C948] font-semibold">$5M to $12M+</span> in annual revenue.
              </p>
            </div>

            {/* Languages */}
            <div>
              <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-[#F0F4FF] mb-4">
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang, index) => (
                  <motion.span
                    key={lang.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-4 py-2 rounded-full bg-[#131D35] border border-[rgba(79,142,247,0.2)] text-sm text-[#F0F4FF]"
                  >
                    {lang.name} <span className="text-[#8B9CC4]">({lang.level})</span>
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Marketplaces */}
            <div>
              <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-[#F0F4FF] mb-4">
                Marketplaces
              </h3>
              <div className="flex flex-wrap gap-3">
                {marketplaces.map((marketplace, index) => (
                  <motion.span
                    key={marketplace}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 107, 53, 0.1)" }}
                    className="px-4 py-2 rounded-lg bg-[#0F1729] border border-[rgba(79,142,247,0.2)] text-[#F0F4FF] font-medium transition-colors cursor-default"
                  >
                    {marketplace}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
