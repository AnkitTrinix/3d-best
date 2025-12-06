"use client"

import { motion } from "framer-motion"
import { Workflow, Users, BarChart3, ArrowRight, Webhook, MessageSquare, FileDown } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Workflow,
    title: "Workflow Builder",
    description:
      "Drag & drop pipeline builder with conditional steps and webhooks. Create complex automation flows without writing code.",
    bullets: ["Visual drag & drop interface", "Conditional logic steps", "Webhook integrations", "Template library"],
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Built for teams of all sizes. Manage roles, share views, and collaborate in real-time with comments.",
    bullets: ["Role-based permissions", "Real-time comments", "Shared workspaces", "Activity feeds"],
  },
  {
    icon: BarChart3,
    title: "Analytics & Alerts",
    description:
      "Real-time dashboards with SLA alerts. Export your data to CSV and integrate with your existing tools.",
    bullets: ["Real-time dashboards", "SLA monitoring", "CSV export", "Custom reports"],
  },
]

export function FeaturesContent() {
  return (
    <div className="px-6 md:px-12 py-24">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center mb-24"
      >
        <span className="font-mono text-xs tracking-widest text-accent mb-4 block">FEATURES</span>
        <h1 className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6">
          Powerful automation,
          <br />
          <span className="italic">built for teams</span>
        </h1>
        <p className="font-mono text-sm text-muted-foreground max-w-xl mx-auto">
          Everything you need to automate your workflows, collaborate with your team, and scale your operations.
        </p>
      </motion.div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-24">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="group relative p-8 border border-border bg-card hover:border-accent/50 transition-colors duration-300"
          >
            <feature.icon className="w-8 h-8 text-accent mb-6" />
            <h3 className="font-sans text-2xl mb-4">{feature.title}</h3>
            <p className="font-mono text-xs text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>
            <ul className="space-y-2">
              {feature.bullets.map((bullet) => (
                <li key={bullet} className="font-mono text-xs text-muted-foreground flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-accent" />
                  {bullet}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Additional Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-6xl mx-auto mb-24"
      >
        <h2 className="font-sans text-3xl md:text-4xl text-center mb-12">
          And <span className="italic">much more</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Webhook, label: "API Webhooks" },
            { icon: MessageSquare, label: "Slack Integration" },
            { icon: FileDown, label: "Data Export" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-4 p-6 border border-border">
              <item.icon className="w-5 h-5 text-accent" />
              <span className="font-mono text-sm">{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-center"
      >
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-mono text-sm tracking-wider hover:bg-accent transition-colors duration-300"
        >
          START 14-DAY TRIAL
          <ArrowRight className="w-4 h-4" />
        </Link>
        <p className="font-mono text-xs text-muted-foreground mt-4">No credit card required</p>
      </motion.div>
    </div>
  )
}
