"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface BlogPostProps {
  post: {
    title: string
    date: string
    category: string
    readTime: string
    content: string
  }
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <div className="px-6 md:px-12 py-24">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto"
      >
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-300 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          BACK TO BLOG
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="font-mono text-xs text-accent">{post.category}</span>
            <span className="font-mono text-xs text-muted-foreground">{post.date}</span>
            <span className="font-mono text-xs text-muted-foreground">{post.readTime}</span>
          </div>
          <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl font-light tracking-tight">{post.title}</h1>
        </header>

        {/* Content */}
        <div className="prose prose-invert prose-lg max-w-none">
          {post.content.split("\n\n").map((paragraph, index) => {
            if (paragraph.startsWith("## ")) {
              return (
                <h2 key={index} className="font-sans text-2xl md:text-3xl mt-12 mb-6">
                  {paragraph.replace("## ", "")}
                </h2>
              )
            }
            if (paragraph.startsWith("```")) {
              const code = paragraph.replace(/```\w*\n?/g, "")
              return (
                <pre key={index} className="p-4 bg-secondary border border-border overflow-x-auto my-6">
                  <code className="font-mono text-xs text-muted-foreground">{code}</code>
                </pre>
              )
            }
            if (paragraph.startsWith("- **")) {
              const items = paragraph.split("\n").filter(Boolean)
              return (
                <ul key={index} className="space-y-2 my-6">
                  {items.map((item, i) => (
                    <li key={i} className="font-mono text-sm text-muted-foreground flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      <span
                        dangerouslySetInnerHTML={{ __html: item.replace(/- \*\*(.+?)\*\*/, "<strong>$1</strong>") }}
                      />
                    </li>
                  ))}
                </ul>
              )
            }
            return (
              <p key={index} className="font-mono text-sm text-muted-foreground leading-relaxed my-6">
                {paragraph}
              </p>
            )
          })}
        </div>
      </motion.article>
    </div>
  )
}
