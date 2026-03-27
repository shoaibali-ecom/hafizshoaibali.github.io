"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Briefcase, Users, Award } from "lucide-react"

const experiences = [
  {
    title: "Senior e-Commerce Brand Manager",
    company: "iZonefy",
    location: "Orlando, FL",
    period: "Nov 2023 – Present",
    badge: { text: "Current Role", color: "#FF6B35" },
    icon: Briefcase,
    bullets: [
      "Own end-to-end PPC management: campaign architecture, keyword harvesting, bid optimization",
      "SQPR analysis moving keywords from Page 2–3 to Page 1 Top 5",
      "Listing SEO across title, bullets, backend & A+ content using Helium10 Cerebro/Magnet",
      "Coordinate pricing, deals, bundles to lift CVR during ranking acceleration",
      "Brand P&L ownership with contribution margin analysis & FBA fee optimization",
      "OKR-based reporting frameworks for full brand KPI visibility",
    ],
  },
  {
    title: "e-Commerce Brand Manager",
    company: "Urtasker Inc",
    location: "New York, NY",
    period: "Mar 2019 – Nov 2023",
    badge: { text: "4.5 Years", color: "#4F8EF7" },
    icon: Briefcase,
    bullets: [
      "Managed 12 simultaneous brands ($3M–$8M+ annual revenue each)",
      "Reduced portfolio TACOS from ~18% to sub-12% through restructuring & keyword harvesting",
      "$400K+ cumulative annual PPC spend managed with maintained/improved ROAS",
      "CVR improvements of 15–30% across fully optimized listings",
      "Won Top Quality Assurance Manager Award 2020 & 2021",
    ],
  },
  {
    title: "Operations Manager",
    company: "Urtasker Inc",
    location: "Dual Role",
    period: "Jan 2020 – Dec 2020",
    badge: { text: "Leadership", color: "#F7C948" },
    icon: Users,
    bullets: [
      "Managed 25+ personnel for UK & EU marketplace clients",
      "Built SOPs for PPC workflows, catalog health & client reporting",
      "Led Islamabad branch during COVID-19 maintaining full-service continuity",
    ],
  },
  {
    title: "UAE Career",
    company: "MetLife ALICO • Enjazat Services • Aramex Emirates",
    location: "Dubai & Abu Dhabi",
    period: "2008 – 2018",
    badge: { text: "10 Years", color: "#8B9CC4" },
    icon: Award,
    bullets: [
      "Business development, direct sales, client relationship management across multinational companies",
      "Excellence in Customer Service Award — Aramex Emirates 2011",
    ],
  },
]

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section id="experience" className="py-20 md:py-32 relative bg-[#0F1729]/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-syne)] text-3xl md:text-4xl font-bold text-[#F0F4FF] mb-4">
            Career Journey
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] mx-auto rounded-full" />
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[rgba(79,142,247,0.2)] -translate-x-1/2">
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[#FF6B35] to-[#F7C948]"
              style={{ height: lineHeight }}
            />
            {/* Traveling dot */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FF6B35] shadow-[0_0_10px_rgba(255,107,53,0.5)]"
              style={{ top: lineHeight }}
            />
          </div>

          {/* Experience cards */}
          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => {
              const Icon = exp.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={exp.period}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative pl-12 md:pl-0 ${
                    isEven ? "md:pr-[calc(50%+2rem)]" : "md:pl-[calc(50%+2rem)]"
                  }`}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#131D35] border-2 flex items-center justify-center z-10`}
                    style={{ borderColor: exp.badge.color }}
                  >
                    <Icon size={18} style={{ color: exp.badge.color }} />
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 rounded-2xl bg-[#131D35]/80 border border-[rgba(79,142,247,0.15)] card-glow"
                  >
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: `${exp.badge.color}15`,
                          color: exp.badge.color,
                        }}
                      >
                        {exp.badge.text}
                      </span>
                      <span className="text-sm text-[#8B9CC4]">{exp.period}</span>
                    </div>

                    <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#F0F4FF] mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-[#FF6B35] font-medium mb-1">{exp.company}</p>
                    <p className="text-sm text-[#8B9CC4] mb-4">{exp.location}</p>

                    <ul className="space-y-2">
                      {exp.bullets.map((bullet, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.1 }}
                          className="flex items-start gap-3 text-sm text-[#8B9CC4]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] mt-1.5 flex-shrink-0" />
                          {bullet}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
