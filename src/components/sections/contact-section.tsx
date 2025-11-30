"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ContactSVG } from "@/components/animated-svgs"
import { Facebook, Heart, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react"



export function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-lg px-4 py-2">
            <Mail className="mr-2 h-4 w-4" />
            Get In Touch
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Plan Your Perfect Stay</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to experience luxury and hospitality at its finest? Contact us to book your stay or learn more about
            our services.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: MapPin,
              title: "Visit Us",
              info: "Gazipur, Dhaka, Bangladesh",
              detail: "Easy to find with ample parking",
            },
            {
              icon: Phone,
              title: "Call Us",
              info: "+880 1XXX-XXXXXX",
              detail: "24/7 customer support available",
            },
            {
              icon: Mail,
              title: "Email Us",
              info: "info@deepaliresort.com",
              detail: "We respond within 24 hours",
            },
          ].map((contact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center bg-card p-8 rounded-2xl shadow-lg transition-all duration-300 border border-border hover:shadow-xl"
            >
              <div className="bg-primary/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/20">
                <contact.icon className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{contact.title}</h3>
              <p className="text-lg font-semibold text-foreground mb-2">{contact.info}</p>
              <p className="text-muted-foreground">{contact.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center items-center"
          >
            <div className="text-center">
              <div className="rounded-2xl overflow-hidden">
                <ContactSVG />
              </div>
              <div className="mt-8">
                <h4 className="text-2xl font-bold text-foreground mb-6">Follow Our Journey</h4>
                <div className="flex justify-center space-x-6">
                  {[
                    {
                      icon: Facebook,
                      href: "https://www.facebook.com/deepaliresort/",
                      color: "bg-primary hover:bg-primary/90",
                      name: "Facebook",
                    },
                    {
                      icon: Instagram,
                      href: "#",
                      color: "bg-primary hover:bg-primary/90",
                      name: "Instagram",
                    },
                    {
                      icon: Twitter,
                      href: "#",
                      color: "bg-primary hover:bg-primary/90",
                      name: "Twitter",
                    },
                  ].map((social, index) => (
                    <motion.div key={index} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}>
                      <Link
                        href={social.href}
                        className={`${social.color} p-4 rounded-2xl transition-all duration-300 inline-block shadow-lg`}
                        aria-label={social.name}
                      >
                        <social.icon className="h-6 w-6 text-white" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 shadow-2xl bg-card border border-border">
              <h3 className="text-3xl font-bold text-foreground mb-8">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">
                      First Name
                    </label>
                    <Input placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">
                      Last Name
                    </label>
                    <Input placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Email</label>
                  <Input type="email" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Phone</label>
                  <Input placeholder="+880 1XXX-XXXXXX" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Message</label>
                  <Textarea placeholder="Tell us about your requirements and preferred dates..." rows={5} />
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button className="w-full bg-primary-gradient hover:bg-primary-gradient-hover text-white text-lg py-4 shadow-lg">
                    <Heart className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </motion.div>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
