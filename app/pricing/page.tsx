import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { PricingContent } from "@/components/pricing-content"

export const metadata: Metadata = {
  title: "Pricing | SaaS Platform",
  description: "Simple, transparent pricing for teams of all sizes. Start free, upgrade when you're ready.",
}

export default function PricingPage() {
  return (
    <PageLayout>
      <PricingContent />
    </PageLayout>
  )
}
