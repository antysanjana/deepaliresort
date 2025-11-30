"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Car, MapIcon, MapPin, Shield } from "lucide-react"
import { LocationSVG } from "@/components/animated-svgs"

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

export function LocationSection() {
  return (
    <section className="py-32 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-lg px-4 py-2 [&>svg]:size-5">
            <MapIcon className="mr-2" />
            Prime Location
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Heart of Gazipur, Dhaka</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Strategically located in Gazipur with easy access to Dhaka city center, major attractions, and
            transportation hubs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="rounded-2xl overflow-hidden">
            <LocationSVG />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {[
              {
                title: "Easy Access",
                desc: "Just 30 minutes from Dhaka city center via modern highway connections",
                icon: Car,
              },
              {
                title: "Transportation",
                desc: "Complimentary shuttle service to major shopping centers and attractions",
                icon: Shield,
              },
              {
                title: "Nearby Attractions",
                desc: "Close to Gazipur Safari Park, shopping malls, and cultural heritage sites",
                icon: MapPin,
              },
            ].map((item, index) => (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <motion.div key={index} variants={itemVariants as any} className="flex items-start space-x-6">
                <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
