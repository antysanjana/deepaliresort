"use client"

import { useScroll, useSpring, motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsOverviewSection } from "@/components/sections/stats-overview-section"
import { RoomsSection } from "@/components/sections/rooms-section"
import { DiningSection } from "@/components/sections/dining-section"
import { SpaWellnessSection } from "@/components/sections/spa-wellness-section"
import { GallerySection } from "@/components/sections/gallery-section"
import { LocationSection } from "@/components/sections/location-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { ContactSection } from "@/components/sections/contact-section"
import { CtaSection } from "@/components/sections/cta-section"

export default function DeepaliResortLanding() {
  const { scrollYProgress } = useScroll()
  const pathLength = useSpring(scrollYProgress, { stiffness: 400, damping: 40 })

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-500">
      <Header />
      <HeroSection />
      <StatsOverviewSection />
      <RoomsSection />
      <DiningSection />
      <SpaWellnessSection />
      <GallerySection />
      <LocationSection />
      <TestimonialsSection />
      <ContactSection />
      <CtaSection />
      <Footer />

      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-emerald-500 z-50"
        style={{ scaleX: pathLength }}
        transformTemplate={({ scaleX }) => `scaleX(${scaleX})`}
      />
    </div>
  )
}
