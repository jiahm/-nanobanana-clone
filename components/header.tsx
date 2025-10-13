"use client"

import { Button } from "@/components/ui/button"
import { Banana } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Banana className="h-6 w-6 text-banana-yellow" />
          <span className="text-xl font-bold">Nano Banana</span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#editor" className="text-sm font-medium hover:text-banana-dark transition-colors">
            Image Editor
          </a>
          <a href="#showcase" className="text-sm font-medium hover:text-banana-dark transition-colors">
            Showcase
          </a>
          <a href="#features" className="text-sm font-medium hover:text-banana-dark transition-colors">
            Features
          </a>
          <a href="#pricing" className="text-sm font-medium hover:text-banana-dark transition-colors">
            Pricing
          </a>
          <a href="#faq" className="text-sm font-medium hover:text-banana-dark transition-colors">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">
            Log In
          </Button>
          <Button size="sm" className="bg-banana-yellow text-foreground hover:bg-banana-dark">
            Sign Up
          </Button>
        </div>
      </div>
    </header>
  )
}
