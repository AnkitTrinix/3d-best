"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Book, Code, Webhook, HelpCircle, ChevronRight, Copy, Check } from "lucide-react"
import Link from "next/link"

const sections = [
  { id: "quickstart", label: "Quickstart", icon: Book },
  { id: "api", label: "API Reference", icon: Code },
  { id: "webhooks", label: "Webhooks", icon: Webhook },
  { id: "faq", label: "FAQ", icon: HelpCircle },
]

const codeExample = `// Initialize the client
import { SaaSClient } from '@saas/sdk';

const client = new SaaSClient({
  apiKey: process.env.SAAS_API_KEY,
});

// Create a workflow
const workflow = await client.workflows.create({
  name: 'My First Workflow',
  trigger: 'webhook',
  steps: [
    { action: 'transform', config: { /* ... */ } },
    { action: 'notify', config: { channel: 'slack' } },
  ],
});

console.log('Workflow created:', workflow.id);`

export function DocsContent() {
  const [activeSection, setActiveSection] = useState("quickstart")
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)]">
      {/* Sidebar */}
      <motion.aside
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden md:block w-64 border-r border-border p-6"
      >
        <h2 className="font-mono text-xs tracking-widest text-muted-foreground mb-6">DOCUMENTATION</h2>
        <nav className="space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-3 px-4 py-2 font-mono text-sm transition-colors duration-200 ${
                activeSection === section.id
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <section.icon className="w-4 h-4" />
              {section.label}
            </button>
          ))}
        </nav>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 max-w-4xl">
        {/* Mobile Section Nav */}
        <div className="md:hidden flex gap-2 mb-8 overflow-x-auto pb-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-4 py-2 font-mono text-xs whitespace-nowrap border transition-colors duration-200 ${
                activeSection === section.id ? "border-accent text-foreground" : "border-border text-muted-foreground"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>

        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeSection === "quickstart" && (
            <>
              <span className="font-mono text-xs tracking-widest text-accent mb-4 block">QUICKSTART</span>
              <h1 className="font-sans text-4xl md:text-5xl font-light tracking-tight mb-6">
                Get started in <span className="italic">3 steps</span>
              </h1>
              <p className="font-mono text-sm text-muted-foreground mb-12 leading-relaxed">
                Follow this guide to set up your first workflow and start automating your processes.
              </p>

              {/* Steps */}
              <div className="space-y-8 mb-12">
                {[
                  {
                    step: "01",
                    title: "Create an account",
                    description: "Sign up for a free account and verify your email address.",
                  },
                  {
                    step: "02",
                    title: "Get your API key",
                    description: "Navigate to Settings → API Keys and generate a new key.",
                  },
                  {
                    step: "03",
                    title: "Create your first workflow",
                    description: "Use the SDK or dashboard to create and deploy your workflow.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-6">
                    <span className="font-mono text-2xl text-accent">{item.step}</span>
                    <div>
                      <h3 className="font-sans text-xl mb-2">{item.title}</h3>
                      <p className="font-mono text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Code Example */}
              <div className="relative">
                <div className="flex items-center justify-between px-4 py-2 bg-secondary border border-border border-b-0">
                  <span className="font-mono text-xs text-muted-foreground">example.ts</span>
                  <button
                    onClick={handleCopy}
                    className="font-mono text-xs text-muted-foreground hover:text-foreground flex items-center gap-2"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
                <pre className="p-4 bg-background border border-border overflow-x-auto">
                  <code className="font-mono text-xs text-muted-foreground">{codeExample}</code>
                </pre>
              </div>
            </>
          )}

          {activeSection === "api" && (
            <>
              <span className="font-mono text-xs tracking-widest text-accent mb-4 block">API REFERENCE</span>
              <h1 className="font-sans text-4xl md:text-5xl font-light tracking-tight mb-6">
                API <span className="italic">Reference</span>
              </h1>
              <p className="font-mono text-sm text-muted-foreground mb-8 leading-relaxed">
                Complete reference for our REST API endpoints.
              </p>
              <div className="space-y-4">
                {["Authentication", "Workflows", "Triggers", "Actions", "Users", "Teams"].map((item) => (
                  <Link
                    key={item}
                    href="#"
                    className="flex items-center justify-between p-4 border border-border hover:border-accent/50 transition-colors duration-200"
                  >
                    <span className="font-mono text-sm">{item}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </Link>
                ))}
              </div>
            </>
          )}

          {activeSection === "webhooks" && (
            <>
              <span className="font-mono text-xs tracking-widest text-accent mb-4 block">WEBHOOKS</span>
              <h1 className="font-sans text-4xl md:text-5xl font-light tracking-tight mb-6">
                <span className="italic">Webhooks</span> Guide
              </h1>
              <p className="font-mono text-sm text-muted-foreground mb-8 leading-relaxed">
                Learn how to set up webhooks to receive real-time notifications.
              </p>
              <div className="p-6 border border-border bg-card">
                <h3 className="font-sans text-xl mb-4">Webhook Events</h3>
                <ul className="space-y-3">
                  {["workflow.created", "workflow.completed", "workflow.failed", "user.invited"].map((event) => (
                    <li key={event} className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {event}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {activeSection === "faq" && (
            <>
              <span className="font-mono text-xs tracking-widest text-accent mb-4 block">FAQ</span>
              <h1 className="font-sans text-4xl md:text-5xl font-light tracking-tight mb-6">
                Frequently Asked <span className="italic">Questions</span>
              </h1>
              <div className="space-y-6">
                {[
                  {
                    q: "How do I reset my API key?",
                    a: "Navigate to Settings → API Keys, revoke the old key, and generate a new one.",
                  },
                  {
                    q: "Can I use multiple triggers per workflow?",
                    a: "Yes, Pro and Enterprise plans support multiple triggers per workflow.",
                  },
                  {
                    q: "What's the rate limit for API calls?",
                    a: "Starter: 100 req/min, Pro: 1000 req/min, Enterprise: Custom limits.",
                  },
                ].map((item) => (
                  <div key={item.q} className="p-6 border border-border">
                    <h3 className="font-sans text-lg mb-2">{item.q}</h3>
                    <p className="font-mono text-sm text-muted-foreground">{item.a}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </main>
    </div>
  )
}
