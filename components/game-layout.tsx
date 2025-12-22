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
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="icon" className="h-10 w-10 border-2 bg-transparent">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
              <p className="text-sm text-gray-600">{subtitle}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">{children}</main>
    </div>
  )
}
