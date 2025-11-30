"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bed, Calendar } from "lucide-react"
import { RoomsSVG } from "@/components/animated-svgs"
import Link from "next/link"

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

export function RoomsSection() {
  return (
    <section id="rooms" className="py-32 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-lg px-4 py-2 [&>svg]:size-5">
            <Bed className="mr-2" />
            Luxury Accommodations
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Comfort Redefined</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Choose from our selection of elegantly designed rooms and suites, each offering modern amenities and
            stunning views of Gazipur&apos;s landscape.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="rounded-2xl overflow-hidden">
            <RoomsSVG />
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
                title: "Deluxe Rooms",
                desc: "Spacious rooms with city views, premium bedding, and modern amenities including free WiFi and air conditioning",
                price: "৳8,000/night",
                features: ["32 sqm", "City View", "Free WiFi"],
              },
              {
                title: "Premium Suites",
                desc: "Luxurious suites with separate living areas, work desk, and premium bathroom amenities",
                price: "৳15,000/night",
                features: ["55 sqm", "Living Area", "Premium Bath"],
              },
              {
                title: "Executive Suites",
                desc: "Top-floor suites with panoramic views, private balcony, and exclusive concierge service",
                price: "৳25,000/night",
                features: ["75 sqm", "Balcony", "Concierge"],
              },
            ].map((room, index) => (
              <motion.div
                key={index}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                variants={itemVariants as any}
                className="bg-card p-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-border"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-foreground">{room.title}</h3>
                  <span className="text-2xl font-bold text-primary">{room.price}</span>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">{room.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="flex justify-end">
                  <Link href={`/book?room=${encodeURIComponent(room.title)}`}>
                    <Button 
                      size="sm"
                      className="bg-primary-gradient hover:bg-primary-gradient-hover text-white font-medium"
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      Book Now
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
