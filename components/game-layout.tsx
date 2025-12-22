"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"

interface GameLayoutProps {
  children: ReactNode
  subject: "korean" | "math" | "english"
  title: string
  subtitle: string
  gradient: string
}

export function GameLayout({ children, subject, title, subtitle, gradient }: GameLayoutProps) {
  return (
    <div className={`min-h-screen bg-gradient-to-br ${gradient}`}>
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b-4 border-white/50 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/">
              <Button variant="outline" size="icon" className="h-9 w-9 sm:h-10 sm:w-10 border-2 bg-transparent">
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-800">{title}</h1>
              <p className="text-xs sm:text-sm text-gray-600">{subtitle}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">{children}</main>
    </div>
  )
}
