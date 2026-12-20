"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

interface LoggedInHeaderProps {
  userName: string
  onLogout?: () => void
  hideNavLinks?: boolean
}

export function LoggedInHeader({ userName, onLogout, hideNavLinks = false }: LoggedInHeaderProps) {
  const userInitial = userName.charAt(0).toUpperCase()

  const colors = ["bg-blue-500", "bg-green-500", "bg-purple-500", "bg-pink-500", "bg-indigo-500"]
  const colorIndex = userName.charCodeAt(0) % colors.length
  const avatarColor = colors[colorIndex]

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">K</span>
          </div>
          <span className="font-bold text-xl text-foreground">Kinesis</span>
        </Link>
        <div className="flex items-center gap-4">
          {!hideNavLinks && (
            <>
              <Link href="/projects">
                <Button variant="ghost">Projects</Button>
              </Link>
              <Link href="/mentors">
                <Button variant="ghost">Mentors</Button>
              </Link>
            </>
          )}
          <div className="flex items-center gap-3">
            <Link href="/profile">
              <button
                className={`w-10 h-10 rounded-full ${avatarColor} flex items-center justify-center text-white font-bold text-sm hover:opacity-90 transition-opacity`}
              >
                {userInitial}
              </button>
            </Link>
            <Button variant="outline" size="sm" onClick={onLogout}>
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
