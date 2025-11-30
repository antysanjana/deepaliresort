"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Quote, Star } from "lucide-react"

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

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-lg px-4 py-2 [&>svg]:size-5">
            <Quote className="mr-2" />
            Guest Testimonials
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">What Our Guests Say</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Hear from our satisfied guests about their unforgettable experiences at Deepal Downtown Resort.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {[
            {
              quote:
                "Deepal Downtown Resort exceeded all my expectations! The staff were incredibly friendly, the rooms were luxurious, and the dining experience was exceptional. A true gem in Gazipur.",
              author: "Aisha Rahman",
              rating: 5,
            },
            {
              quote:
                "A perfect getaway from the city hustle. The serene environment, beautiful pool, and top-notch spa services made my stay truly relaxing. Highly recommend!",
              author: "Omar Khan",
              rating: 5,
            },
            {
              quote:
                "From the moment we arrived, we felt pampered. The attention to detail in every aspect, from the room amenities to the delicious food, was outstanding. We'll definitely be back!",
              author: "Nusrat Jahan",
              rating: 4,
            },
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              variants={itemVariants as any}
              className="bg-card p-8 rounded-2xl shadow-lg transition-all duration-300 flex flex-col border border-border hover:shadow-xl"
            >
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < testimonial.rating ? "text-primary" : "text-muted"
                    } fill-current`}
                  />
                ))}
              </div>
              <p className="text-lg text-muted-foreground mb-6 italic leading-relaxed flex-grow">
                &quot;{testimonial.quote}&quot;
              </p>
              <div className="font-semibold text-foreground text-right">- {testimonial.author}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
