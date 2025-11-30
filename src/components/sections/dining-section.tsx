"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Clock, Coffee, Utensils } from "lucide-react"
import { DiningSVG } from "@/components/animated-svgs"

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

export function DiningSection() {
  return (
    <section id="dining" className="py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-lg px-4 py-2 [&>svg]:size-5">
            <Utensils className="mr-2" />
            Fine Dining Experience
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Culinary Excellence</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Savor authentic Bengali cuisine and international delicacies prepared by our expert chefs using the finest
            local and imported ingredients.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {[
              {
                name: "Bangla Bhojon",
                desc: "Traditional Bengali restaurant featuring authentic flavors, fresh river fish, and aromatic rice dishes",
                icon: Coffee,
                timing: "7:00 AM - 11:00 PM",
              },
              {
                name: "International Cuisine",
                desc: "Global dishes with a local twist, featuring Continental, Chinese, and Indian specialties",
                icon: Utensils,
                timing: "12:00 PM - 12:00 AM",
              },
              {
                name: "Rooftop Café",
                desc: "Casual dining with panoramic city views, perfect for coffee, snacks, and light meals",
                icon: Coffee,
                timing: "6:00 AM - 11:00 PM",
              },
            ].map((restaurant, index) => (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <motion.div key={index} variants={itemVariants as any} className="flex items-start space-x-6">
                <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20">
                  <restaurant.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{restaurant.name}</h3>
                  <p className="text-muted-foreground mb-3 leading-relaxed">{restaurant.desc}</p>
                  <div className="flex items-center text-sm text-primary font-medium">
                    <Clock className="h-4 w-4 mr-2" />
                    {restaurant.timing}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="rounded-2xl overflow-hidden">
            <DiningSVG />
          </div>
        </div>
      </div>
    </section>
  )
}
