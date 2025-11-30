"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter, TreePine } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-background text-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <motion.div className="flex items-center space-x-3 mb-6" whileHover={{ scale: 1.02 }}>
              <TreePine className="h-10 w-10 text-primary" />
              <span className="text-2xl font-bold text-primary-gradient">Deepal Downtown Resort</span>
            </motion.div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Experience unparalleled luxury and create unforgettable memories in the heart of Gazipur, Dhaka,
              Bangladesh.
            </p>
            <div className="flex space-x-4">
              {[
                {
                  icon: Facebook,
                  href: "https://www.facebook.com/deepaliresort/",
                  color: "hover:text-primary",
                },
                { icon: Instagram, href: "#", color: "hover:text-primary" },
                { icon: Twitter, href: "#", color: "hover:text-primary" },
              ].map((social, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2, y: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link href={social.href} className={`text-muted-foreground ${social.color} transition-colors duration-300`}>
                    <social.icon className="h-6 w-6" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-primary">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Rooms", "Dining", "Gallery", "Testimonials", "Contact"].map((link, index) => (
                <motion.li key={index} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link
                    href={`#${link.toLowerCase()}`}
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-primary">Our Services</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>Luxury Accommodations</li>
              <li>Fine Dining Restaurants</li>
              <li>Spa & Wellness Center</li>
              <li>Event Planning & Catering</li>
              <li>Conference Facilities</li>
              <li>Transportation Services</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 text-primary">Contact Info</h4>
            <div className="space-y-4 text-muted-foreground">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-1" />
                <span>Gazipur, Dhaka, Bangladesh</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary" />
                <span>+880 1XXX-XXXXXX</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary" />
                <span>info@deepaliresort.com</span>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          className="border-t border-border pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-muted-foreground">
            &copy; {new Date().getFullYear()} Deepal Downtown Resort. All rights reserved.
            <span className="text-primary ml-2">Made with ❤️ for unforgettable experiences</span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
