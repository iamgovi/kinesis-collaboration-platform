"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LoggedInHeader } from "@/components/logged-in-header"
import { MessageSquare } from "lucide-react"

type UserRole = "student" | "mentor"

export default function ProfilePage() {
  const [userRole, setUserRole] = useState<UserRole>("student")
  const [availability, setAvailability] = useState<"available" | "limited" | "unavailable">("available")

  const [profile, setProfile] = useState({
    name: "Alex Johnson",
    email: "alex@example.com",
    bio: "Full-stack developer passionate about building collaborative tools",
    university: "Stanford University",
    major: "Computer Science",
    skills: ["React", "TypeScript", "Node.js", "UI Design"],
    joinDate: "January 2024",
  })

  const [editData, setEditData] = useState(profile)
  const [newSkill, setNewSkill] = useState("")

  const handleSave = () => {
    setProfile(editData)
  }

  const addSkill = () => {
    if (newSkill.trim() && !profile.skills.includes(newSkill.trim())) {
      setProfile({ ...profile, skills: [...profile.skills, newSkill.trim()] })
      setNewSkill("")
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setProfile({ ...profile, skills: profile.skills.filter((s) => s !== skillToRemove) })
  }

  const getAvailabilityColor = (status: "available" | "limited" | "unavailable") => {
    switch (status) {
      case "available":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "limited":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "unavailable":
        return "bg-red-500/20 text-red-400 border-red-500/30"
    }
  }

  const menteeProjects = [
    {
      id: "1",
      title: "Data Analytics Platform",
      description: "Real-time analytics dashboard for student research data",
      teamMembers: ["Alex", "Jordan", "Casey"],
    },
    {
      id: "2",
      title: "Community Health Initiative",
      description: "Connecting students with local health outreach programs",
      teamMembers: ["Taylor", "Morgan"],
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <LoggedInHeader userName={profile.name} onLogout={() => console.log("Logout")} />

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Profile Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-primary-foreground">{profile.name.charAt(0)}</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">{profile.name}</h1>
                <p className="text-sm text-muted-foreground">Joined {profile.joinDate}</p>
                <div className="mt-3 flex gap-2">
                  <Button
                    size="sm"
                    variant={userRole === "student" ? "default" : "outline"}
                    onClick={() => setUserRole("student")}
                  >
                    Student View
                  </Button>
                  <Button
                    size="sm"
                    variant={userRole === "mentor" ? "default" : "outline"}
                    onClick={() => setUserRole("mentor")}
                  >
                    Mentor View
                  </Button>
                </div>
              </div>
            </div>
            <Link href="/profile/edit">
              <Button>Edit Profile</Button>
            </Link>
          </div>
        </div>

        {userRole === "student" ? (
          // Student View Tabs
          <Tabs defaultValue="about" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
            </TabsList>

            {/* About Tab */}
            <TabsContent value="about">
              <Card>
                <CardHeader>
                  <CardTitle>About You</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Bio</h3>
                      <p className="text-foreground">{profile.bio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Skills Tab */}
            <TabsContent value="skills">
              <Card>
                <CardHeader>
                  <CardTitle>Skills & Expertise</CardTitle>
                  <CardDescription>Technologies and skills you're proficient in</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill) => (
                        <div
                          key={skill}
                          className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary flex items-center gap-2"
                        >
                          {skill}
                          <button
                            onClick={() => removeSkill(skill)}
                            className="ml-1 hover:opacity-70 transition-opacity"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-border">
                      <label className="text-sm font-medium text-foreground mb-2 block">Add a new skill...</label>
                      <div className="flex gap-2">
                        <Input
                          type="text"
                          placeholder="e.g., Python, Figma, AWS"
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addSkill()}
                          className="bg-input border-border"
                        />
                        <Button onClick={addSkill} variant="outline">
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Projects Tab */}
            <TabsContent value="projects">
              <Card>
                <CardHeader>
                  <CardTitle>Your Projects</CardTitle>
                  <CardDescription>Projects you're currently working on</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        title: "AI Chat Platform",
                        description: "Building a collaborative AI chat tool for teams",
                        status: "In Progress",
                      },
                      {
                        title: "Design System",
                        description: "Creating a comprehensive design system for startups",
                        status: "In Progress",
                      },
                    ].map((project, i) => (
                      <div key={i} className="p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-foreground">{project.title}</h3>
                          <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full">
                            {project.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{project.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        ) : (
          // Mentor View Tabs
          <Tabs defaultValue="about" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="expertise">Skills & Expertise</TabsTrigger>
              <TabsTrigger value="mentees">My Mentees</TabsTrigger>
              <TabsTrigger value="availability">My Availability</TabsTrigger>
            </TabsList>

            {/* About Tab */}
            <TabsContent value="about">
              <Card>
                <CardHeader>
                  <CardTitle>About You</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-1">Bio</h3>
                      <p className="text-foreground">{profile.bio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Skills & Expertise Tab */}
            <TabsContent value="expertise">
              <Card>
                <CardHeader>
                  <CardTitle>Skills & Expertise</CardTitle>
                  <CardDescription>Technologies and skills you're proficient in</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill) => (
                        <div
                          key={skill}
                          className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary flex items-center gap-2"
                        >
                          {skill}
                          <button
                            onClick={() => removeSkill(skill)}
                            className="ml-1 hover:opacity-70 transition-opacity"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-border">
                      <label className="text-sm font-medium text-foreground mb-2 block">Add a new skill...</label>
                      <div className="flex gap-2">
                        <Input
                          type="text"
                          placeholder="e.g., Python, Figma, AWS"
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && addSkill()}
                          className="bg-input border-border"
                        />
                        <Button onClick={addSkill} variant="outline">
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* My Mentees Tab - Reused from Mentor Dashboard */}
            <TabsContent value="mentees">
              <Card>
                <CardHeader>
                  <CardTitle>My Mentees</CardTitle>
                  <CardDescription>Projects you're currently mentoring</CardDescription>
                </CardHeader>
                <CardContent>
                  {menteeProjects.length === 0 ? (
                    <div className="p-8 text-center">
                      <p className="text-muted-foreground">You are not currently mentoring any projects.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {menteeProjects.map((project) => (
                        <div
                          key={project.id}
                          className="p-6 border border-border rounded-lg hover:border-primary/50 transition-colors"
                        >
                          <div className="space-y-4">
                            <div>
                              <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
                              <p className="text-muted-foreground text-sm">{project.description}</p>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-border">
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Team:</span>
                                <div className="flex gap-2">
                                  {project.teamMembers.map((member, idx) => (
                                    <div
                                      key={idx}
                                      className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold text-primary"
                                    >
                                      {member.charAt(0)}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                                <MessageSquare className="w-4 h-4" />
                                Message Team
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* My Availability Tab - Reused from Mentor Dashboard */}
            <TabsContent value="availability">
              <Card>
                <CardHeader>
                  <CardTitle>My Availability</CardTitle>
                  <CardDescription>Manage your mentoring availability</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {(["available", "limited", "unavailable"] as const).map((status) => (
                      <label
                        key={status}
                        className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:bg-card/50 transition-colors"
                      >
                        <input
                          type="radio"
                          name="availability"
                          value={status}
                          checked={availability === status}
                          onChange={(e) => setAvailability(e.target.value as "available" | "limited" | "unavailable")}
                          className="w-4 h-4 cursor-pointer"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-foreground capitalize">{status}</p>
                          <p className="text-xs text-muted-foreground">
                            {status === "available" && "Ready to take on new mentees"}
                            {status === "limited" && "Can mentor 1-2 more projects"}
                            {status === "unavailable" && "Not accepting new mentees"}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>

                  {/* Status Indicator */}
                  <div className={`p-3 rounded-lg border ${getAvailabilityColor(availability)}`}>
                    <p className="text-sm font-medium">
                      Status: <span className="capitalize">{availability}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </main>
  )
}
