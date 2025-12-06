"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Starter",
    price: { monthly: "₹499", yearly: "₹399" },
    period: "/mo",
    description: "Perfect for small teams getting started",
    users: "5 users",
    features: ["5 team members", "10 workflows", "Basic analytics", "Email support", "1GB storage"],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Pro",
    price: { monthly: "₹2,499", yearly: "₹1,999" },
    period: "/mo",
    description: "For growing teams that need more power",
    users: "25 users",
    features: [
      "25 team members",
      "Unlimited workflows",
      "Advanced analytics",
      "Priority support",
      "10GB storage",
      "API access",
      "Custom integrations",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: { monthly: "Custom", yearly: "Custom" },
    period: "",
    description: "For large organizations with custom needs",
    users: "Unlimited",
    features: [
      "Unlimited team members",
      "Unlimited workflows",
      "Custom analytics",
      "24/7 dedicated support",
      "Unlimited storage",
      "Full API access",
      "Custom integrations",
      "SLA guarantees",
      "On-premise option",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export function PricingContent() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <div className="px-6 md:px-12 py-24">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center mb-16"
      >
        <span className="font-mono text-xs tracking-widest text-accent mb-4 block">PRICING</span>
        <h1 className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6">
          Simple, <span className="italic">transparent</span> pricing
        </h1>
        <p className="font-mono text-sm text-muted-foreground max-w-xl mx-auto">
          Start free, upgrade when you're ready. No hidden fees, no surprises.
        </p>
      </motion.div>

      {/* Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="flex items-center justify-center gap-4 mb-16"
      >
        <span className={`font-mono text-sm ${!isYearly ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
        <button
          onClick={() => setIsYearly(!isYearly)}
          className="relative w-14 h-7 bg-secondary rounded-full p-1 transition-colors duration-300"
          aria-label="Toggle yearly pricing"
        >
          <motion.div
            className="w-5 h-5 bg-accent rounded-full"
            animate={{ x: isYearly ? 28 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        </button>
        <span className={`font-mono text-sm ${isYearly ? "text-foreground" : "text-muted-foreground"}`}>
          Yearly <span className="text-accent">(Save 20%)</span>
        </span>
      </motion.div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
            className={`relative p-8 border ${
              plan.highlighted ? "border-accent bg-accent/5" : "border-border bg-card"
            }`}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-8 px-3 py-1 bg-accent text-background font-mono text-xs">
                POPULAR
              </span>
            )}
            <div className="mb-6">
              <h3 className="font-sans text-2xl mb-2">{plan.name}</h3>
              <p className="font-mono text-xs text-muted-foreground">{plan.description}</p>
            </div>
            <div className="mb-6">
              <span className="font-sans text-4xl md:text-5xl">
                {isYearly ? plan.price.yearly : plan.price.monthly}
              </span>
              <span className="font-mono text-sm text-muted-foreground">{plan.period}</span>
              <p className="font-mono text-xs text-muted-foreground mt-2">{plan.users}</p>
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 font-mono text-xs">
                  <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href={plan.name === "Enterprise" ? "/contact" : "/pricing"}
              className={`w-full flex items-center justify-center gap-2 px-6 py-3 font-mono text-sm tracking-wider transition-colors duration-300 ${
                plan.highlighted
                  ? "bg-accent text-background hover:bg-accent/90"
                  : "bg-foreground text-background hover:bg-foreground/90"
              }`}
            >
              {plan.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
