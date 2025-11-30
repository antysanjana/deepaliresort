"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Dumbbell, Flower2, Heart, Waves } from "lucide-react"
import { SpaSVG } from "@/components/animated-svgs"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
}

export function SpaWellnessSection() {
  return (
    <section className="py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-lg px-4 py-2 [&>svg]:size-5">
            <Flower2 className="mr-2" />
            Spa & Wellness
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Rejuvenate Your Soul</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Unwind and refresh with our comprehensive spa and wellness facilities designed to restore your mind, body,
            and spirit.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="rounded-2xl overflow-hidden">
            <SpaSVG />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {[
              {
                name: "Spa Treatments",
                desc: "Traditional massages and modern therapies",
                icon: Flower2,
              },
              {
                name: "Fitness Center",
                desc: "State-of-the-art equipment and personal trainers",
                icon: Dumbbell,
              },
              {
                name: "Swimming Pool",
                desc: "Olympic-sized pool with poolside service",
                icon: Waves,
              },
              {
                name: "Yoga Studio",
                desc: "Daily sessions with certified instructors",
                icon: Heart,
              },
            ].map((facility, index) => (
              <motion.div
                key={index}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                variants={itemVariants as any}
                className="bg-card p-8 rounded-2xl text-center shadow-lg transition-all duration-300 border border-border hover:shadow-xl"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/20">
                  <facility.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{facility.name}</h3>
                <p className="text-muted-foreground leading-relaxed">{facility.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
