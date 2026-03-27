"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MessageCircle, Linkedin, Phone, Send, ArrowRight } from "lucide-react"

const contactMethods = [
  {
    icon: Mail,
    label: "Email Me",
    href: "mailto:shoaibali.hafiz@gmail.com",
    color: "#FF6B35",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/16315955115",
    color: "#22C55E",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shoaibali-ecommerce",
    color: "#4F8EF7",
  },
  {
    icon: Phone,
    label: "Call",
    href: "tel:+923083730001",
    color: "#F7C948",
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`)
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)
    window.location.href = `mailto:shoaibali.hafiz@gmail.com?subject=${subject}&body=${body}`
    
    setTimeout(() => {
      setIsSubmitting(false)
      setFormData({ name: "", email: "", message: "" })
    }, 1000)
  }

  return (
    <section id="contact" className="py-20 md:py-32 relative bg-[#0F1729]/30">
      {/* Background gradient */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#FF6B35] rounded-full blur-[200px]" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#4F8EF7] rounded-full blur-[200px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-syne)] text-3xl md:text-4xl font-bold text-[#F0F4FF] mb-4">
            Let&apos;s Grow Your Brand
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left side - CTA & Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-[family-name:var(--font-syne)] text-3xl md:text-4xl font-bold text-[#F0F4FF] mb-4">
                Ready to Scale?
              </h3>
              <p className="text-lg text-[#8B9CC4] leading-relaxed">
                Whether you need a dedicated Amazon Brand Manager or want to discuss your brand&apos;s growth strategy — let&apos;s talk.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactMethods.map((method, index) => {
                const Icon = method.icon
                
                return (
                  <motion.a
                    key={method.label}
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.03, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-[#131D35]/80 border border-[rgba(79,142,247,0.15)] hover:border-[#FF6B35]/50 transition-all group"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                      style={{ backgroundColor: `${method.color}15` }}
                    >
                      <Icon size={24} style={{ color: method.color }} />
                    </div>
                    <span className="font-semibold text-[#F0F4FF] group-hover:text-[#FF6B35] transition-colors">
                      {method.label}
                    </span>
                    <ArrowRight size={18} className="ml-auto text-[#8B9CC4] group-hover:text-[#FF6B35] group-hover:translate-x-1 transition-all" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Right side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="p-6 md:p-8 rounded-2xl bg-[#131D35]/80 border border-[rgba(79,142,247,0.15)]">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#F0F4FF] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0F1729] border border-[rgba(79,142,247,0.2)] text-[#F0F4FF] placeholder-[#8B9CC4] focus:outline-none focus:border-[#FF6B35] transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#F0F4FF] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0F1729] border border-[rgba(79,142,247,0.2)] text-[#F0F4FF] placeholder-[#8B9CC4] focus:outline-none focus:border-[#FF6B35] transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#F0F4FF] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0F1729] border border-[rgba(79,142,247,0.2)] text-[#F0F4FF] placeholder-[#8B9CC4] focus:outline-none focus:border-[#FF6B35] transition-colors resize-none"
                    placeholder="Tell me about your brand and how I can help..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full relative overflow-hidden px-6 py-4 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] text-[#0A0F1E] font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  <Send size={18} className={isSubmitting ? "animate-pulse" : ""} />
                  <motion.div
                    className="absolute inset-0 animate-shimmer opacity-0 hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
