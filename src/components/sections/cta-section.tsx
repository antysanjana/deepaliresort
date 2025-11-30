"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Calendar, Heart, Phone } from "lucide-react"

export function CtaSection() {
  return (
    <section className="py-32 bg-primary-gradient text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="inline-block mb-8"
          >
            <Heart className="h-20 w-20 text-white" />
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Your Dream Vacation
            <span className="block">Awaits You!</span>
          </h2>

          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90 leading-relaxed">
            Don&apos;t just dream about the perfect getaway – make it happen at Deepal Downtown Resort where luxury meets
            unforgettable experiences in the heart of Bangladesh.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 text-xl px-10 py-5 shadow-2xl [&>svg]:size-5">
                <Calendar className="mr-3" />
                Book Your Stay Now
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="outline"
                className="border-white/50 text-white hover:bg-white hover:text-primary text-xl px-10 py-5 bg-white/10 backdrop-blur-sm"
              >
                <Phone className="mr-3 h-6 w-6" />
                Call Us Today
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
