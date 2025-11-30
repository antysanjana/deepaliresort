"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { TreePine } from "lucide-react"
import { motion } from "framer-motion"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-8"
      >
        <TreePine className="h-24 w-24 text-primary mx-auto mb-4" />
        <h1 className="text-6xl md:text-8xl font-bold text-primary">404</h1>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-3xl md:text-4xl font-semibold mb-4 text-foreground"
      >
        Page Not Found
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-lg md:text-xl max-w-md mb-8 text-muted-foreground"
      >
        Oops! The page you are looking for does not exist or has been moved.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
      >
        <Link href="/" passHref>
          <Button size="lg" className="bg-primary-gradient hover:bg-primary-gradient-hover text-white text-lg px-8 py-4 shadow-lg">
            Go Back Home
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
