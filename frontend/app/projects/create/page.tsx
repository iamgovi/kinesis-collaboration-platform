"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { LoggedInHeader } from "@/components/logged-in-header"

interface FormData {
  title: string
  description: string
  longDescription: string
  category: string
  maxMembers: string
  timeline: string
  skills: string
  goals: string
}

const categories = ["AI/ML", "Design", "Mobile", "Data Science", "Web", "DevTools", "Other"]

export default function CreateProjectPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    longDescription: "",
    category: "",
    maxMembers: "5",
    timeline: "",
    skills: "",
    goals: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {}

    if (currentStep === 1) {
      if (!formData.title.trim()) newErrors.title = "Project title is required"
      if (!formData.description.trim()) newErrors.description = "Short description is required"
      if (!formData.category) newErrors.category = "Category is required"
    } else if (currentStep === 2) {
      if (!formData.longDescription.trim()) newErrors.longDescription = "Detailed description is required"
      if (!formData.timeline.trim()) newErrors.timeline = "Timeline is required"
    } else if (currentStep === 3) {
      if (!formData.skills.trim()) newErrors.skills = "At least one skill is required"
      if (!formData.goals.trim()) newErrors.goals = "Project goals are required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1)
    }
  }

  const handlePrevious = () => {
    setStep(step - 1)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateStep(step)) {
      console.log("Form submitted:", formData)
      // TODO: Submit form data to backend
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <LoggedInHeader userName="Alex Johnson" onLogout={() => console.log("Logout")} />

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-2">Create a New Project</h1>
          <p className="text-lg text-muted-foreground">
            Share your project idea and find collaborators to bring it to life
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                    stepNum <= step
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground border border-border"
                  }`}
                >
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 rounded-full transition-colors ${
                      stepNum < step ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Basic Info</span>
            <span>Details</span>
            <span>Skills & Goals</span>
          </div>
        </div>

        {/* Form Card */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>
              {step === 1 && "Project Basics"}
              {step === 2 && "Project Details"}
              {step === 3 && "Skills & Goals"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Tell us about your project"}
              {step === 2 && "Provide more information about your project"}
              {step === 3 && "Define required skills and project goals"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Basic Info */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="title" className="text-sm font-medium text-foreground">
                      Project Title *
                    </label>
                    <Input
                      id="title"
                      name="title"
                      placeholder="e.g., AI Chat Platform"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="bg-input border-border"
                    />
                    {errors.title && <p className="text-xs text-destructive">{errors.title}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="description" className="text-sm font-medium text-foreground">
                      Short Description *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      placeholder="One-line summary of your project"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-md bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      rows={2}
                    />
                    {errors.description && <p className="text-xs text-destructive">{errors.description}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="category" className="text-sm font-medium text-foreground">
                      Category *
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-md bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Select a category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    {errors.category && <p className="text-xs text-destructive">{errors.category}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="maxMembers" className="text-sm font-medium text-foreground">
                      Team Size (max members)
                    </label>
                    <Input
                      id="maxMembers"
                      name="maxMembers"
                      type="number"
                      min="1"
                      max="20"
                      value={formData.maxMembers}
                      onChange={handleInputChange}
                      className="bg-input border-border"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Details */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="longDescription" className="text-sm font-medium text-foreground">
                      Detailed Description *
                    </label>
                    <textarea
                      id="longDescription"
                      name="longDescription"
                      placeholder="Provide a detailed description of your project, its goals, and what you're trying to achieve"
                      value={formData.longDescription}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-md bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      rows={6}
                    />
                    {errors.longDescription && <p className="text-xs text-destructive">{errors.longDescription}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="timeline" className="text-sm font-medium text-foreground">
                      Project Timeline *
                    </label>
                    <Input
                      id="timeline"
                      name="timeline"
                      placeholder="e.g., 6 months, 3 weeks"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="bg-input border-border"
                    />
                    {errors.timeline && <p className="text-xs text-destructive">{errors.timeline}</p>}
                  </div>
                </div>
              )}

              {/* Step 3: Skills & Goals */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="skills" className="text-sm font-medium text-foreground">
                      Required Skills *
                    </label>
                    <textarea
                      id="skills"
                      name="skills"
                      placeholder="List required skills separated by commas (e.g., React, Node.js, Python)"
                      value={formData.skills}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-md bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      rows={3}
                    />
                    {errors.skills && <p className="text-xs text-destructive">{errors.skills}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="goals" className="text-sm font-medium text-foreground">
                      Project Goals *
                    </label>
                    <textarea
                      id="goals"
                      name="goals"
                      placeholder="List your project goals separated by line breaks"
                      value={formData.goals}
                      onChange={handleInputChange}
                      className="w-full p-3 rounded-md bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      rows={4}
                    />
                    {errors.goals && <p className="text-xs text-destructive">{errors.goals}</p>}
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-4 pt-6 border-t border-border">
                {step > 1 && (
                  <Button type="button" variant="outline" onClick={handlePrevious} className="flex-1 bg-transparent">
                    Previous
                  </Button>
                )}
                {step < 3 ? (
                  <Button type="button" onClick={handleNext} className={step > 1 ? "flex-1" : "w-full"}>
                    Next
                  </Button>
                ) : (
                  <Button type="submit" className={step > 1 ? "flex-1" : "w-full"}>
                    Create Project
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="mt-8 p-4 bg-muted/50 border border-border rounded-lg">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Tip:</span> Be clear and specific about your project goals and required skills
            to attract the right collaborators.
          </p>
        </div>
      </div>
    </main>
  )
}
