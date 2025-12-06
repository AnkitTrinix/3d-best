"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Phone, MapPin, ArrowRight, Check } from "lucide-react"

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="px-6 md:px-12 py-24">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center mb-16"
      >
        <span className="font-mono text-xs tracking-widest text-accent mb-4 block">CONTACT</span>
        <h1 className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6">
          Let's <span className="italic">talk</span>
        </h1>
        <p className="font-mono text-sm text-muted-foreground max-w-xl mx-auto">
          Have a question or want to learn more? We'd love to hear from you.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 border border-accent bg-accent/5">
              <Check className="w-12 h-12 text-accent mb-4" />
              <h3 className="font-sans text-2xl mb-2">Message sent!</h3>
              <p className="font-mono text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block font-mono text-xs tracking-widest text-muted-foreground mb-2">
                  NAME
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-background border border-border font-mono text-sm focus:border-accent focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block font-mono text-xs tracking-widest text-muted-foreground mb-2">
                  EMAIL
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-background border border-border font-mono text-sm focus:border-accent focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block font-mono text-xs tracking-widest text-muted-foreground mb-2">
                  MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 bg-background border border-border font-mono text-sm focus:border-accent focus:outline-none transition-colors resize-none"
                  placeholder="How can we help?"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-foreground text-background font-mono text-sm tracking-wider hover:bg-accent transition-colors duration-300"
              >
                SEND MESSAGE
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </motion.div>

        {/* Contact Info & Map */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-accent mt-0.5" />
              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground mb-1">EMAIL</p>
                <a href="mailto:hello@saas.com" className="font-mono text-sm hover:text-accent transition-colors">
                  hello@saas.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-accent mt-0.5" />
              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground mb-1">PHONE</p>
                <a href="tel:+918001234567" className="font-mono text-sm hover:text-accent transition-colors">
                  +91 800 123 4567
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-accent mt-0.5" />
              <div>
                <p className="font-mono text-xs tracking-widest text-muted-foreground mb-1">OFFICE</p>
                <p className="font-mono text-sm">
                  123 Tech Park, Sector 5<br />
                  Bangalore, Karnataka 560001
                </p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="aspect-[4/3] bg-secondary border border-border flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="font-mono text-xs text-muted-foreground">Map Placeholder</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
