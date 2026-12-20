"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"

export function Navigation() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/projects" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">K</span>
            </div>
            <span className="font-bold text-xl text-foreground">Kinesis</span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/projects">
              <Button variant={isActive("/projects") ? "default" : "ghost"} size="sm">
                Projects
              </Button>
            </Link>
            <Link href="/mentors">
              <Button variant={isActive("/mentors") ? "default" : "ghost"} size="sm">
                Mentors
              </Button>
            </Link>
            <Link href="/me">
              <Button variant={isActive("/me") ? "default" : "ghost"} size="sm">
                Profile
              </Button>
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link href="/me">
              <Button variant="ghost" size="sm">
                Profile
              </Button>
            </Link>
            <Button variant="outline" size="sm">
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
