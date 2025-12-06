"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Home } from "lucide-react"

export function NotFoundContent() {
  return (
    <div className="px-6 md:px-12 py-24 min-h-[60vh] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <span className="font-mono text-9xl md:text-[12rem] font-light text-accent/20">404</span>
        <h1 className="font-sans text-4xl md:text-5xl font-light tracking-tight mb-4 -mt-8">
          Page not <span className="italic">found</span>
        </h1>
        <p className="font-mono text-sm text-muted-foreground max-w-md mx-auto mb-8">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background font-mono text-sm tracking-wider hover:bg-accent transition-colors duration-300"
          >
            <Home className="w-4 h-4" />
            BACK TO HOME
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border font-mono text-sm tracking-wider hover:border-accent transition-colors duration-300"
          >
            CONTACT SUPPORT
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
