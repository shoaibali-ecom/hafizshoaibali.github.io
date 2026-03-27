"use client"

import { motion } from "framer-motion"
import { Target, FileText, TrendingUp, Brain } from "lucide-react"

const skillGroups = [
  {
    title: "Advertising & Ranking",
    icon: Target,
    color: "#FF6B35",
    skills: [
      "Amazon PPC Strategy",
      "Campaign Architecture",
      "SQPR Analysis",
      "Keyword Harvesting",
      "Organic Ranking",
      "Sponsored Products",
      "Sponsored Brands",
      "Sponsored Display",
      "Bid Management",
      "ACOS Optimization",
      "TACOS Optimization",
      "Wasted Spend Elimination",
    ],
  },
  {
    title: "Listing & Conversion",
    icon: FileText,
    color: "#4F8EF7",
    skills: [
      "Listing SEO",
      "Title Optimization",
      "Bullet Points",
      "Backend Keywords",
      "A+ Content",
      "Helium10",
      "DataDive",
      "Brand Analytics",
      "CVR Optimization",
      "Variation Architecture",
      "Parent-Child Strategy",
      "Browse Node Corrections",
    ],
  },
  {
    title: "Growth Strategy & P&L",
    icon: TrendingUp,
    color: "#F7C948",
    skills: [
      "Pricing Strategy",
      "Coupon Architecture",
      "Deal Events",
      "Bundle Strategy",
      "Contribution Margin Analysis",
      "Brand P&L Ownership",
      "Inventory Forecasting",
      "FBA Fee Optimization",
      "IPI Management",
      "Restock Planning",
    ],
  },
  {
    title: "Intelligence & Reporting",
    icon: Brain,
    color: "#22C55E",
    skills: [
      "DataDive Competitor Analysis",
      "Keyword Gap Analysis",
      "Market Basket Analysis",
      "Helium10 Tracker",
      "Weekly Performance Summaries",
      "Sellerboard",
      "Excel P&L Models",
      "OKR Frameworks",
      "Competitive Mapping",
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-syne)] text-3xl md:text-4xl font-bold text-[#F0F4FF] mb-4">
            Core Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {skillGroups.map((group, groupIndex) => {
            const Icon = group.icon
            
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: groupIndex * 0.1, duration: 0.5 }}
                className="p-6 md:p-8 rounded-2xl bg-[#131D35]/60 border border-[rgba(79,142,247,0.15)] card-glow"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${group.color}15` }}
                  >
                    <Icon size={24} style={{ color: group.color }} />
                  </div>
                  <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#F0F4FF]">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: groupIndex * 0.1 + skillIndex * 0.03 }}
                      whileHover={{
                        backgroundColor: `${group.color}20`,
                        scale: 1.05,
                        y: -2,
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#0F1729] border border-[rgba(79,142,247,0.15)] text-sm text-[#8B9CC4] transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
