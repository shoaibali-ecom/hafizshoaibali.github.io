"use client"

import { motion } from "framer-motion"
import { TrendingDown, Rocket, TrendingUp, BarChart3, DollarSign, Zap, Heart, ArrowUpRight } from "lucide-react"

const results = [
  {
    icon: TrendingDown,
    metric: "18% → <12%",
    title: "TACOS Reduction",
    description: "Reduced portfolio TACOS through campaign restructuring & wasted spend elimination",
    color: "#22C55E",
    size: "large",
  },
  {
    icon: Rocket,
    metric: "Page 2–3 → Page 1 Top 5",
    title: "Organic Rankings",
    description: "Moved priority keywords through SQPR analysis & search-centric PPC",
    color: "#4F8EF7",
    size: "large",
  },
  {
    icon: TrendingUp,
    metric: "+15–30%",
    title: "CVR Improvement",
    description: "Listing conversion rate improvement across fully optimized accounts",
    color: "#FF6B35",
    size: "medium",
  },
  {
    icon: BarChart3,
    metric: "40% YoY",
    title: "Revenue Growth",
    description: "Consistent year-over-year revenue scaling for $3M–$12M+ brands",
    color: "#F7C948",
    size: "medium",
  },
  {
    icon: DollarSign,
    metric: "$400K+",
    title: "PPC Managed",
    description: "Cumulative annual ad spend managed with maintained or improved ROAS",
    color: "#F7C948",
    size: "medium",
  },
  {
    icon: Zap,
    metric: "$50K in 6 months",
    title: "TikTok Shop",
    description: "Built TikTok Shop channel from zero through social commerce & influencer strategy",
    color: "#4F8EF7",
    size: "medium",
  },
  {
    icon: Heart,
    metric: "+40%",
    title: "Client Retention",
    description: "Improved client retention through structured reporting & consistent target delivery",
    color: "#FF6B35",
    size: "small",
  },
  {
    icon: ArrowUpRight,
    metric: "+30% AOV",
    title: "AOV Lift",
    description: "Product repositioning lifting average order value across relaunched SKUs",
    color: "#22C55E",
    size: "small",
  },
]

export function ResultsSection() {
  return (
    <section id="results" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-syne)] text-3xl md:text-4xl font-bold text-[#F0F4FF] mb-4">
            Results That Speak
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] mx-auto rounded-full" />
          <p className="mt-6 text-lg text-[#8B9CC4] max-w-2xl mx-auto">
            Measurable outcomes delivered through coordinated PPC, SEO, listing optimization, and offer execution
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {results.map((result, index) => {
            const Icon = result.icon
            const isLarge = result.size === "large"
            
            return (
              <motion.div
                key={result.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: `0 0 40px ${result.color}20`
                }}
                className={`relative p-6 md:p-8 rounded-2xl bg-[#131D35]/80 border border-[rgba(79,142,247,0.15)] overflow-hidden group cursor-default ${
                  isLarge ? "md:col-span-2" : ""
                }`}
                style={{
                  borderColor: `${result.color}20`,
                }}
              >
                {/* Gradient glow background */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at top right, ${result.color}10 0%, transparent 60%)`
                  }}
                />

                <div className="relative z-10">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${result.color}15` }}
                  >
                    <Icon size={24} style={{ color: result.color }} />
                  </div>

                  <div 
                    className="font-[family-name:var(--font-jetbrains)] text-3xl md:text-4xl font-bold mb-2"
                    style={{ color: result.color }}
                  >
                    {result.metric}
                  </div>

                  <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-[#F0F4FF] mb-2">
                    {result.title}
                  </h3>

                  <p className="text-sm text-[#8B9CC4] leading-relaxed">
                    {result.description}
                  </p>
                </div>

                {/* Decorative corner accent */}
                <div 
                  className="absolute top-0 right-0 w-20 h-20 opacity-20"
                  style={{
                    background: `linear-gradient(225deg, ${result.color} 0%, transparent 60%)`
                  }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
