"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const team = [
  { name: "Alex Chen", role: "CEO & Co-founder", avatar: "/professional-asian-man-headshot.png" },
  { name: "Sarah Miller", role: "CTO & Co-founder", avatar: "/professional-woman-headshot.png" },
  { name: "James Park", role: "Head of Product", avatar: "/professional-headshot-man-glasses.png" },
]

export function AboutContent() {
  return (
    <div className="px-6 md:px-12 py-24">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center mb-24"
      >
        <span className="font-mono text-xs tracking-widest text-accent mb-4 block">ABOUT US</span>
        <h1 className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6">
          We're building the <span className="italic">future</span> of automation
        </h1>
      </motion.div>

      {/* Story */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="max-w-3xl mx-auto mb-24"
      >
        <h2 className="font-sans text-3xl mb-6">Our Story</h2>
        <div className="space-y-6 font-mono text-sm text-muted-foreground leading-relaxed">
          <p>
            Founded in 2021, we started with a simple observation: teams spend too much time on repetitive tasks that
            could be automated. Our founders, who previously built infrastructure at leading tech companies, set out to
            create a platform that makes automation accessible to everyone—not just developers.
          </p>
          <p>
            Today, we serve thousands of teams worldwide, from early-stage startups to Fortune 500 companies. Our
            platform processes millions of workflows daily, helping organizations save countless hours and focus on what
            truly matters: building great products and serving their customers.
          </p>
        </div>
      </motion.div>

      {/* Team */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-4xl mx-auto mb-24"
      >
        <h2 className="font-sans text-3xl text-center mb-12">Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
              className="text-center"
            >
              <div className="relative w-32 h-32 mx-auto mb-4 overflow-hidden">
                <Image
                  src={member.avatar || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h3 className="font-sans text-xl mb-1">{member.name}</h3>
              <p className="font-mono text-xs text-muted-foreground">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Mission */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="p-12 border border-border bg-card">
          <span className="font-mono text-xs tracking-widest text-accent mb-4 block">OUR MISSION</span>
          <blockquote className="font-sans text-2xl md:text-3xl lg:text-4xl font-light italic">
            "To empower every team to automate their work, so they can focus on what humans do best: create, innovate,
            and connect."
          </blockquote>
        </div>
      </motion.div>
    </div>
  )
}
