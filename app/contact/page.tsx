import type { Metadata } from "next"
import { PageLayout } from "@/components/page-layout"
import { ContactContent } from "@/components/contact-content"

export const metadata: Metadata = {
  title: "Contact | SaaS Platform",
  description: "Get in touch with our team. We'd love to hear from you.",
}

export default function ContactPage() {
  return (
    <PageLayout showCTA={false}>
      <ContactContent />
    </PageLayout>
  )
}
