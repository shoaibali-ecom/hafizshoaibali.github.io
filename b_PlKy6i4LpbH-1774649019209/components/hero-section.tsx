"use client"

import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import { ArrowDown, Download, Trophy } from "lucide-react"

const headlines = [
  "I Scale Amazon Brands.",
  "I Turn Ad Spend Into Revenue.",
  "I Move Rankings to Page 1.",
  "I Manage 12+ Brands at Once.",
]

const stats = [
  { value: 12, suffix: "+", label: "Brands Managed Simultaneously" },
  { value: 7, suffix: "", label: "Years Agency Experience" },
  { value: 12, prefix: "$", suffix: "M+", label: "Max Brand Revenue Managed" },
  { value: 40, suffix: "%", label: "Average YoY Growth Delivered" },
]

function AnimatedCounter({ value, prefix = "", suffix = "", duration = 2000 }: { value: number; prefix?: string; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const startTime = Date.now()
          const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            const easeOut = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(easeOut * value))
            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value, duration, hasAnimated])

  return (
    <span ref={ref} className="font-[family-name:var(--font-jetbrains)]">
      {prefix}{count}{suffix}
    </span>
  )
}

function TypewriterText({ texts }: { texts: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = texts[currentIndex]
    const typingSpeed = isDeleting ? 30 : 80
    const pauseDelay = 2000

    if (!isDeleting && displayText === currentText) {
      setTimeout(() => setIsDeleting(true), pauseDelay)
      return
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % texts.length)
      return
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentText.substring(0, displayText.length - 1)
          : currentText.substring(0, displayText.length + 1)
      )
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentIndex, texts])

  return (
    <span className="inline-flex items-center">
      {displayText}
      <span className="w-1 h-12 md:h-16 bg-[#FF6B35] ml-1 animate-blink" />
    </span>
  )
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    // Create particles
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(79, 142, 247, ${p.opacity})`
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
}

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <ParticleField />
      
      {/* Gradient mesh background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF6B35] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#4F8EF7] rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#131D35] border border-[rgba(79,142,247,0.2)] mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-[#8B9CC4]">Available for new opportunities</span>
            </motion.div>

            <h1 className="font-[family-name:var(--font-syne)] text-4xl sm:text-5xl md:text-6xl font-bold text-[#F0F4FF] mb-6 leading-tight">
              <TypewriterText texts={headlines} />
            </h1>

            <p className="text-lg md:text-xl text-[#8B9CC4] mb-8 max-w-xl">
              Senior Amazon Brand Manager &middot; 7 Years Agency Experience &middot; $400K+ Annual PPC Managed
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <motion.a
                href="#results"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF6B35] text-[#0A0F1E] font-semibold rounded-lg"
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(255, 107, 53, 0.5)" }}
                whileTap={{ scale: 0.98 }}
              >
                View My Results
                <ArrowDown size={18} />
              </motion.a>

              <motion.a
                href="mailto:shoaibali.hafiz@gmail.com?subject=CV%20Request%20-%20Hafiz%20Shoaib%20Ali"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#FF6B35] text-[#FF6B35] font-semibold rounded-lg hover:bg-[#FF6B35] hover:text-[#0A0F1E] transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Download CV
                <Download size={18} />
              </motion.a>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-[#F7C948]/10 to-[#FF6B35]/10 border border-[#F7C948]/30"
            >
              <Trophy className="text-[#F7C948]" size={24} />
              <span className="text-[#F0F4FF] font-medium">Top QA Manager — Urtasker 2020 & 2021</span>
            </motion.div>
          </motion.div>

          {/* Right side - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="relative p-6 rounded-2xl bg-[#131D35]/80 border border-[rgba(79,142,247,0.2)] card-glow"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-[#8B9CC4]">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, y: { duration: 1.5, repeat: Infinity } }}
      >
        <ArrowDown className="text-[#8B9CC4]" size={24} />
      </motion.div>
    </section>
  )
}
