import Link from "next/link"
import { Palette } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Code } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Palette className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block">Design Token Dictionary</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="/dictionaries" className="transition-colors hover:text-foreground/80">
              Dictionaries
            </Link>
            <Link href="/tokens" className="transition-colors hover:text-foreground/80">
              Tokens
            </Link>
            <Link href="/api-docs" className="transition-colors hover:text-foreground/80">
              API
            </Link>
            <Link href="/v0-integration" className="transition-colors hover:text-foreground/80">
              v0 Integration
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="h-8 gap-1">
              <Code className="h-3.5 w-3.5" />
              <span>API Keys</span>
            </Button>
            <Button size="sm" className="h-8 gap-1">
              <span>Get Started</span>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
