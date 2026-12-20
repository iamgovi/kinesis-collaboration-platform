"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { LoggedInHeader } from "@/components/logged-in-header"

interface ProfileFormData {
  name: string
  bio: string
  location: string
}

export default function EditProfilePage() {
  const [formData, setFormData] = useState<ProfileFormData>({
    name: "Alex Johnson",
    bio: "Full-stack developer passionate about building collaborative tools",
    location: "San Francisco, CA",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSaving, setIsSaving] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.bio.trim()) newErrors.bio = "Bio is required"
    if (!formData.location.trim()) newErrors.location = "Location is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSaving(true)
    try {
      // TODO: Submit form data to backend
      console.log("Profile updated:", formData)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      // Redirect back to profile
      window.location.href = "/profile"
    } catch (error) {
      console.error("Error saving profile:", error)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <LoggedInHeader userName={formData.name} onLogout={() => console.log("Logout")} />

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Edit Profile</h1>
          <p className="text-lg text-muted-foreground">Update your profile information</p>
        </div>

        {/* Form Card */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>Update your personal details</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="bg-input border-border"
                />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="bio" className="text-sm font-medium text-foreground">
                  Bio *
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  placeholder="Tell us about yourself and your interests"
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="w-full p-3 rounded-md bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  rows={4}
                />
                {errors.bio && <p className="text-xs text-destructive">{errors.bio}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="location" className="text-sm font-medium text-foreground">
                  Location *
                </label>
                <Input
                  id="location"
                  name="location"
                  placeholder="City, State/Country"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="bg-input border-border"
                />
                {errors.location && <p className="text-xs text-destructive">{errors.location}</p>}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6 border-t border-border">
                <Link href="/profile" className="flex-1">
                  <Button type="button" variant="outline" className="w-full bg-transparent">
                    Cancel
                  </Button>
                </Link>
                <Button type="submit" className="flex-1" disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="mt-8 p-4 bg-muted/50 border border-border rounded-lg">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Note:</span> Your profile information helps other students find you and
            understand your background and interests.
          </p>
        </div>
      </div>
    </main>
  )
}
