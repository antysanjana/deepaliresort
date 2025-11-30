"use client"

import { motion } from "framer-motion"
import { Heart, Star, Clock, TreePine, Waves, Utensils } from "lucide-react"

export function StatsOverviewSection() {
  return (
    <section id="stats-overview" className="py-32 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 justify-center"
        >
          {[
            { number: "1000+", label: "Happy Guests", icon: Heart },
            { number: "4.9", label: "Rating", icon: Star },
            { number: "24/7", label: "Service", icon: Clock },
            { number: "50+", label: "Acres", icon: TreePine },
            { number: "3", label: "Pools", icon: Waves },
            { number: "4", label: "Restaurants", icon: Utensils },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center bg-card p-4 rounded-xl shadow-md border border-border flex flex-col items-center justify-center hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <stat.icon className="h-7 w-7 mb-2 text-primary" />
              <div className="text-2xl font-bold text-foreground">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
