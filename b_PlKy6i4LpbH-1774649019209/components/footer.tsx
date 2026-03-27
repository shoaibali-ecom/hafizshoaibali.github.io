"use client"

import { motion } from "framer-motion"
import { Linkedin, MessageCircle, Mail } from "lucide-react"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#results", label: "Results" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
]

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/shoaibali-ecommerce",
    label: "LinkedIn",
  },
  {
    icon: MessageCircle,
    href: "https://wa.me/16315955115",
    label: "WhatsApp",
  },
  {
    icon: Mail,
    href: "mailto:shoaibali.hafiz@gmail.com",
    label: "Email",
  },
]

export function Footer() {
  return (
    <footer className="py-12 md:py-16 border-t border-[rgba(79,142,247,0.15)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <motion.a
            href="#home"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-xl bg-[#FF6B35] flex items-center justify-center font-[family-name:var(--font-syne)] font-bold text-[#0A0F1E]">
              HSA
            </div>
            <div>
              <span className="font-[family-name:var(--font-syne)] font-bold text-lg text-[#F0F4FF]">
                Hafiz Shoaib Ali
              </span>
              <p className="text-sm text-[#8B9CC4]">Senior Amazon Brand Manager</p>
            </div>
          </motion.a>

          {/* Quick Links */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-4 md:gap-8"
          >
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#8B9CC4] hover:text-[#FF6B35] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon
              
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-[#131D35] border border-[rgba(79,142,247,0.2)] flex items-center justify-center text-[#8B9CC4] hover:text-[#FF6B35] hover:border-[#FF6B35]/50 transition-all"
                >
                  <Icon size={18} />
                </a>
              )
            })}
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center text-[#8B9CC4] italic"
          >
            &ldquo;Scaling Brands. Driving Results. Building Growth.&rdquo;
          </motion.p>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-sm text-[#8B9CC4]/70"
          >
            &copy; {new Date().getFullYear()} Hafiz Shoaib Ali &middot; Senior Amazon Brand Manager
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
