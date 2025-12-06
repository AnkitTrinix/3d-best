import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { NotFoundContent } from "@/components/not-found-content"

export const metadata: Metadata = {
  title: "404 - Page Not Found | SaaS Platform",
  description: "The page you're looking for doesn't exist.",
}

export default function NotFoundPage() {
  return (
    <PageLayout showCTA={false}>
      <NotFoundContent />
    </PageLayout>
  )
}
