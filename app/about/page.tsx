import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { AboutContent } from "@/components/about-content"

export const metadata: Metadata = {
  title: "About | SaaS Platform",
  description: "Learn about our mission to simplify automation for teams worldwide.",
}

export default function AboutPage() {
  return (
    <PageLayout>
      <AboutContent />
    </PageLayout>
  )
}
