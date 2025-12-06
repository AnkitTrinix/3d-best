import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { FeaturesContent } from "@/components/features-content"

export const metadata: Metadata = {
  title: "Features | SaaS Platform",
  description:
    "Powerful automation, built for teams. Explore our workflow builder, team collaboration tools, and analytics.",
}

export default function FeaturesPage() {
  return (
    <PageLayout>
      <FeaturesContent />
    </PageLayout>
  )
}
