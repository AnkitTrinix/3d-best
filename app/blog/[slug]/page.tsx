import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { PageLayout } from "@/components/page-layout"
import { BlogPost } from "@/components/blog-post"

const posts: Record<string, { title: string; date: string; category: string; readTime: string; content: string }> = {
  "how-we-build": {
    title: "How We Build: Our Engineering Philosophy",
    date: "Dec 1, 2025",
    category: "Engineering",
    readTime: "8 min read",
    content: `
## Introduction

At our core, we believe that great software is built by teams that prioritize clarity over cleverness, iteration over perfection, and user needs over technical elegance. This post shares the principles that guide our engineering team.

## Principle 1: Ship Early, Iterate Often

We don't wait for perfection. Every feature starts as a minimal viable version that we can get into users' hands quickly. Real feedback beats hypothetical planning every time.

\`\`\`typescript
// We prefer simple, readable code
const processWorkflow = async (workflow: Workflow) => {
  const validated = await validate(workflow);
  const executed = await execute(validated);
  return notify(executed);
};
\`\`\`

## Principle 2: Boring Technology

We use proven, well-documented tools. Our stack includes:

- **TypeScript** for type safety
- **PostgreSQL** for reliable data storage  
- **Redis** for caching and queues
- **Next.js** for our web applications

## Principle 3: Test What Matters

We focus our testing efforts on business logic and integration points. Unit tests for algorithms, integration tests for APIs, and end-to-end tests for critical user flows.

## Conclusion

Building great software isn't about using the latest frameworks or the most complex architectures. It's about understanding your users, making deliberate technology choices, and creating a culture where engineers can do their best work.

What engineering principles guide your team? We'd love to hear from you.
    `,
  },
}

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = posts[slug]
  if (!post) return { title: "Post Not Found" }
  return {
    title: `${post.title} | SaaS Blog`,
    description: post.content.slice(0, 160),
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = posts[slug]

  if (!post) {
    notFound()
  }

  return (
    <PageLayout>
      <BlogPost post={post} />
    </PageLayout>
  )
}
