"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"

const MOCK_USER = {
  name: "Sarah Chen",
  bio: "Passionate about AI and education. Building tools to make learning more accessible.",
  location: "Vellore, India",
  skills: ["Python", "Machine Learning", "React", "Data Science", "Leadership"],
  projects: [
    { id: 1, title: "AI-Powered Study Assistant", role: "Project Lead" },
    { id: 2, title: "Open Source Contribution Guide", role: "Contributor" },
  ],
  avatar: "SC",
}

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: MOCK_USER.name,
    bio: MOCK_USER.bio,
    location: MOCK_USER.location,
    skills: MOCK_USER.skills.join(", "),
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    console.log("Save profile:", formData)
    setIsEditing(false)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="border-border mb-8">
          <CardContent className="pt-8">
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
              <Avatar className="w-24 h-24">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {MOCK_USER.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                {isEditing ? (
                  <div className="space-y-4">
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-input border-border text-2xl font-bold"
                    />
                    <Input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Location"
                      className="bg-input border-border"
                    />
                    <Textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      placeholder="Bio"
                      className="bg-input border-border"
                    />
                  </div>
                ) : (
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">{MOCK_USER.name}</h1>
                    <p className="text-muted-foreground mt-1">{MOCK_USER.location}</p>
                    <p className="text-foreground mt-3">{MOCK_USER.bio}</p>
                  </div>
                )}
              </div>
              <Button
                onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                variant={isEditing ? "default" : "outline"}
              >
                {isEditing ? "Save" : "Edit Profile"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Skills */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <Input
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="Skills (comma-separated)"
                    className="bg-input border-border"
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {MOCK_USER.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* My Projects */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>My Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {MOCK_USER.projects.map((project) => (
                    <Link key={project.id} href={`/projects/${project.id}`}>
                      <div className="p-4 rounded-lg border border-border hover:bg-muted transition-colors cursor-pointer">
                        <h3 className="font-medium text-foreground">{project.title}</h3>
                        <p className="text-sm text-muted-foreground">{project.role}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg">Profile Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Projects</p>
                  <p className="text-2xl font-bold text-foreground">{MOCK_USER.projects.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Skills</p>
                  <p className="text-2xl font-bold text-foreground">{MOCK_USER.skills.length}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
