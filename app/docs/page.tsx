import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { DocsContent } from "@/components/docs-content"

export const metadata: Metadata = {
  title: "Documentation | SaaS Platform",
  description: "Get started with our platform. Learn how to set up workflows, integrate APIs, and more.",
}

export default function DocsPage() {
  return (
    <PageLayout showCTA={false}>
      <DocsContent />
    </PageLayout>
  )
}
