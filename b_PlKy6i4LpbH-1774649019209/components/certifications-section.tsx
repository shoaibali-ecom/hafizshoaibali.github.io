"use client"

import { motion } from "framer-motion"
import { Award, Medal, BookOpen, Star } from "lucide-react"

const certifications = [
  {
    title: "Amazon DSP Advanced Certification",
    issuer: "Amazon Advertising",
    validity: "Valid through March 2028",
    icon: Medal,
    isActive: true,
    link: "https://advertising.amazon.com/academy/student/path/6635/amazon-dsp-advanced-certification",
  },
  {
    title: "Amazon Retail Advanced Certification",
    issuer: "Amazon Advertising",
    validity: "Valid through March 2028",
    icon: Medal,
    isActive: true,
    link: "https://advertising.amazon.com/academy/student/path/37903/amazon-ads-for-retail-advanced-certification",
  },
  {
    title: "Amazon Ads Advanced Certification",
    issuer: "Amazon Advertising",
    validity: "Valid through March 2028",
    icon: Medal,
    isActive: true,
    link: "https://advertising.amazon.com/academy/student/path/61496/amazon-sponsored-ads-advanced-certification",
  },
]

const awards = [
  {
    title: "Top Quality Assurance Manager",
    issuer: "Urtasker Inc",
    year: "2020 & 2021",
    icon: Award,
    description: "Highest account analysis scores agency-wide across two consecutive years",
  },
  {
    title: "Certified Amazon & Soft Skills Trainer",
    issuer: "Urtasker Inc",
    year: "",
    icon: BookOpen,
    description: "Internal trainer for Amazon PPC, inventory management, catalog operations",
  },
  {
    title: "Excellence in Customer Service Award",
    issuer: "Aramex Emirates",
    year: "2011",
    icon: Star,
    description: "Outstanding client relationship management and service delivery excellence",
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-syne)] text-3xl md:text-4xl font-bold text-[#F0F4FF] mb-4">
            Certifications & Recognition
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] mx-auto rounded-full" />
        </motion.div>

        {/* Amazon Certifications */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-[family-name:var(--font-syne)] text-xl font-semibold text-[#F0F4FF] mb-8 text-center"
          >
            Amazon Official Certifications
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon
              
              return (
                <motion.a
                  key={cert.title}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="relative p-6 rounded-2xl bg-gradient-to-br from-[#F7C948]/10 to-[#FF6B35]/10 border border-[#F7C948]/30 overflow-hidden group"
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <div className="absolute inset-0 animate-shimmer" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#F7C948] to-[#FF6B35] flex items-center justify-center">
                        <Icon size={28} className="text-[#0A0F1E]" />
                      </div>
                      {cert.isActive && (
                        <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                          Active
                        </span>
                      )}
                    </div>

                    <h4 className="font-[family-name:var(--font-syne)] text-lg font-bold text-[#F0F4FF] mb-2">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-[#8B9CC4] mb-2">{cert.issuer}</p>
                    <p className="text-xs text-[#F7C948]">{cert.validity}</p>
                  </div>

                  {/* Seal decoration */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 opacity-10">
                    <div className="w-full h-full rounded-full border-4 border-[#F7C948]" />
                  </div>
                </motion.a>
              )
            })}
          </div>
        </div>

        {/* Awards */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-[family-name:var(--font-syne)] text-xl font-semibold text-[#F0F4FF] mb-8 text-center"
          >
            Agency Recognition & Awards
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-6">
            {awards.map((award, index) => {
              const Icon = award.icon
              
              return (
                <motion.div
                  key={award.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  whileHover={{ scale: 1.03 }}
                  className="p-6 rounded-2xl bg-[#131D35]/60 border border-[rgba(79,142,247,0.15)] card-glow"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center">
                      <Icon size={24} className="text-[#FF6B35]" />
                    </div>
                    {award.year && (
                      <span className="px-3 py-1 rounded-full bg-[#4F8EF7]/10 text-[#4F8EF7] text-xs font-semibold">
                        {award.year}
                      </span>
                    )}
                  </div>

                  <h4 className="font-[family-name:var(--font-syne)] text-lg font-bold text-[#F0F4FF] mb-2">
                    {award.title}
                  </h4>
                  <p className="text-sm text-[#FF6B35] mb-2">{award.issuer}</p>
                  <p className="text-sm text-[#8B9CC4]">{award.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
