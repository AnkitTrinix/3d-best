import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { BlogListing } from "@/components/blog-listing"

export const metadata: Metadata = {
  title: "Blog | SaaS Platform",
  description: "Insights, tutorials, and updates from our team.",
}

export default function BlogPage() {
  return (
    <PageLayout>
      <BlogListing />
    </PageLayout>
  )
}
