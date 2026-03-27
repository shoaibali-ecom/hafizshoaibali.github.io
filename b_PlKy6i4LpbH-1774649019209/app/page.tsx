import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MarqueeBar } from "@/components/marquee-bar"
import { AboutSection } from "@/components/about-section"
import { ResultsSection } from "@/components/results-section"
import { ExperienceSection } from "@/components/experience-section"
import { SkillsSection } from "@/components/skills-section"
import { ToolsSection } from "@/components/tools-section"
import { CertificationsSection } from "@/components/certifications-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <MarqueeBar />
      <AboutSection />
      <ResultsSection />
      <ExperienceSection />
      <SkillsSection />
      <ToolsSection />
      <CertificationsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
