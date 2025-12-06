import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { DashboardContent } from "@/components/dashboard-content"

export const metadata: Metadata = {
  title: "Dashboard Preview | SaaS Platform",
  description: "Preview our powerful dashboard with real-time analytics and workflow management.",
}

export default function DashboardPage() {
  return (
    <PageLayout>
      <DashboardContent />
    </PageLayout>
  )
}
