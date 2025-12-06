"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const posts = [
  {
    slug: "how-we-build",
    title: "How We Build: Our Engineering Philosophy",
    excerpt:
      "A deep dive into the principles that guide our engineering team and how we ship features fast without compromising quality.",
    date: "Dec 1, 2025",
    category: "Engineering",
    readTime: "8 min read",
  },
  {
    slug: "automation-trends-2025",
    title: "Automation Trends to Watch in 2025",
    excerpt:
      "From AI-powered workflows to no-code solutions, here are the trends shaping the future of business automation.",
    date: "Nov 28, 2025",
    category: "Industry",
    readTime: "5 min read",
  },
  {
    slug: "scaling-workflows",
    title: "Scaling Workflows: From 10 to 10,000 Users",
    excerpt: "Lessons learned from helping our largest customers scale their automation infrastructure.",
    date: "Nov 20, 2025",
    category: "Product",
    readTime: "6 min read",
  },
]

export function BlogListing() {
  return (
    <div className="px-6 md:px-12 py-24">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center mb-16"
      >
        <span className="font-mono text-xs tracking-widest text-accent mb-4 block">BLOG</span>
        <h1 className="font-sans text-4xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6">
          Insights & <span className="italic">Updates</span>
        </h1>
        <p className="font-mono text-sm text-muted-foreground max-w-xl mx-auto">
          Thoughts on automation, engineering, and building products that scale.
        </p>
      </motion.div>

      {/* Posts */}
      <div className="max-w-4xl mx-auto space-y-8">
        {posts.map((post, index) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link
              href={`/blog/${post.slug}`}
              className="group block p-8 border border-border hover:border-accent/50 transition-colors duration-300"
            >
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span className="font-mono text-xs text-accent">{post.category}</span>
                <span className="font-mono text-xs text-muted-foreground">{post.date}</span>
                <span className="font-mono text-xs text-muted-foreground">{post.readTime}</span>
              </div>
              <h2 className="font-sans text-2xl md:text-3xl mb-4 group-hover:text-accent transition-colors duration-300">
                {post.title}
              </h2>
              <p className="font-mono text-sm text-muted-foreground mb-6 leading-relaxed">{post.excerpt}</p>
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                READ MORE
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
