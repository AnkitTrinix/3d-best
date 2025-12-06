"use client"

import type { ReactNode } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CustomCursor } from "@/components/custom-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"

interface PageLayoutProps {
  children: ReactNode
  showCTA?: boolean
}

export function PageLayout({ children, showCTA = true }: PageLayoutProps) {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main className="min-h-screen pt-20">{children}</main>
      <Footer showCTA={showCTA} />
    </SmoothScroll>
  )
}
