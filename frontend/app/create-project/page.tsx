"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Textarea } from "@/components/ui/textarea"

export default function CreateProjectPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    fullDescription: "",
    skills: "",
    maxTeamSize: "5",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Create project:", formData)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/projects" className="text-primary hover:underline text-sm mb-4 inline-block">
            ← Back to Projects
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Create New Project</h1>
          <p className="text-muted-foreground mt-2">Share your project idea and find collaborators</p>
        </div>

        {/* Form */}
        <Card className="border-border">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium text-foreground">
                  Project Title
                </label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g., AI-Powered Study Assistant"
                  value={formData.title}
                  onChange={handleChange}
                  className="bg-input border-border"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium text-foreground">
                  Short Description
                </label>
                <Input
                  id="description"
                  name="description"
                  placeholder="Brief one-line description of your project"
                  value={formData.description}
                  onChange={handleChange}
                  className="bg-input border-border"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="fullDescription" className="text-sm font-medium text-foreground">
                  Full Description
                </label>
                <Textarea
                  id="fullDescription"
                  name="fullDescription"
                  placeholder="Describe your project in detail. What are you building? What's the goal? Why is it important?"
                  value={formData.fullDescription}
                  onChange={handleChange}
                  className="bg-input border-border min-h-32"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="skills" className="text-sm font-medium text-foreground">
                  Skills Needed
                </label>
                <Input
                  id="skills"
                  name="skills"
                  placeholder="e.g., Python, React, UI/UX, Machine Learning (comma-separated)"
                  value={formData.skills}
                  onChange={handleChange}
                  className="bg-input border-border"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="maxTeamSize" className="text-sm font-medium text-foreground">
                  Maximum Team Size
                </label>
                <Input
                  id="maxTeamSize"
                  name="maxTeamSize"
                  type="number"
                  min="1"
                  max="20"
                  value={formData.maxTeamSize}
                  onChange={handleChange}
                  className="bg-input border-border"
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit" className="flex-1">
                  Create Project
                </Button>
                <Link href="/projects" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
