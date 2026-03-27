"use client"

import { motion } from "framer-motion"

const tools = [
  { name: "Helium10", category: "Research" },
  { name: "DataDive", category: "Intelligence" },
  { name: "Brand Analytics", category: "SQPR" },
  { name: "Amazon Ads Console", category: "PPC" },
  { name: "Bulk Sheets", category: "PPC" },
  { name: "Sellerboard", category: "P&L" },
  { name: "Excel", category: "Modelling" },
  { name: "Flat Files", category: "Catalog" },
  { name: "A+ Content Manager", category: "Listings" },
  { name: "Brand Registry", category: "Catalog" },
  { name: "Notion", category: "Ops" },
  { name: "Slack", category: "Communication" },
  { name: "Google Sheets", category: "Reporting" },
  { name: "Zoom", category: "Client" },
]

export function ToolsSection() {
  return (
    <section className="py-20 md:py-32 relative bg-[#0F1729]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-syne)] text-3xl md:text-4xl font-bold text-[#F0F4FF] mb-4">
            My Tech Stack
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{
                scale: 1.05,
                y: -5,
                boxShadow: "0 0 20px rgba(255, 107, 53, 0.2)",
                borderColor: "rgba(255, 107, 53, 0.5)",
              }}
              className="p-4 rounded-xl bg-[#131D35]/80 border border-[rgba(79,142,247,0.15)] text-center transition-all cursor-default"
            >
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-gradient-to-br from-[#FF6B35]/20 to-[#F7C948]/20 flex items-center justify-center">
                <span className="text-lg font-bold text-[#F0F4FF]">{tool.name.charAt(0)}</span>
              </div>
              <h4 className="font-medium text-[#F0F4FF] text-sm mb-1">{tool.name}</h4>
              <span className="text-xs text-[#8B9CC4]">{tool.category}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
