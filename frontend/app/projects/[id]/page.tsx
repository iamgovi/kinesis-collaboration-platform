"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LoggedInHeader } from "@/components/logged-in-header"

interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
  skills: string[]
}

interface ProjectDetailsPageProps {
  params: {
    id: string
  }
}

const mockProjectDetails = {
  id: "1",
  title: "AI Chat Platform",
  description: "Building a collaborative AI chat tool for teams with real-time collaboration features",
  longDescription:
    "We're creating an innovative AI-powered chat platform that enables teams to collaborate seamlessly. The platform features real-time messaging, AI-assisted responses, code sharing, and project management integration. Our goal is to make team communication more efficient and productive.",
  category: "AI/ML",
  status: "Recruiting",
  members: 3,
  maxMembers: 5,
  skills: ["React", "Node.js", "Python", "OpenAI API", "WebSocket", "PostgreSQL"],
  image: "/ai-chat-platform.jpg",
  startDate: "January 2024",
  timeline: "6 months",
  goals: [
    "Build a fully functional AI chat platform with real-time messaging",
    "Integrate OpenAI API for intelligent responses",
    "Implement user authentication and team management",
    "Deploy to production with scalable infrastructure",
  ],
  teamMembers: [
    {
      id: "1",
      name: "Sarah Chen",
      role: "Project Lead",
      avatar: "SC",
      skills: ["React", "Node.js", "Project Management"],
    },
    {
      id: "2",
      name: "Marcus Johnson",
      role: "Backend Developer",
      avatar: "MJ",
      skills: ["Python", "PostgreSQL", "API Design"],
    },
    {
      id: "3",
      name: "Emma Rodriguez",
      role: "Frontend Developer",
      avatar: "ER",
      skills: ["React", "TypeScript", "UI/UX"],
    },
  ],
  updates: [
    {
      date: "March 15, 2024",
      title: "Backend API Complete",
      description: "Finished implementing all core API endpoints for messaging and user management",
    },
    {
      date: "March 8, 2024",
      title: "UI Design Finalized",
      description: "Completed design system and component library for the platform",
    },
    {
      date: "March 1, 2024",
      title: "Project Kickoff",
      description: "Team assembled and project planning completed",
    },
  ],
}

export default function ProjectDetailsPage({ params }: ProjectDetailsPageProps) {
  const [hasJoined, setHasJoined] = useState(false)
  const project = mockProjectDetails

  const handleJoinProject = () => {
    setHasJoined(true)
  }

  return (
    <main className="min-h-screen bg-background">
      <LoggedInHeader userName="Alex Johnson" onLogout={() => console.log("Logout")} />

      {/* Project Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-sm px-3 py-1 bg-primary/20 text-primary rounded-full font-medium">
                  {project.category}
                </span>
                <span
                  className={`text-sm px-3 py-1 rounded-full font-medium ${
                    project.status === "Recruiting" ? "bg-blue-500/20 text-blue-400" : "bg-green-500/20 text-green-400"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-3">{project.title}</h1>
              <p className="text-lg text-muted-foreground mb-4">{project.description}</p>
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <span>Started: {project.startDate}</span>
                <span>Timeline: {project.timeline}</span>
                <span>
                  {project.members}/{project.maxMembers} members
                </span>
              </div>
            </div>
            <Button
              size="lg"
              onClick={handleJoinProject}
              disabled={hasJoined || project.members >= project.maxMembers}
              className="whitespace-nowrap"
            >
              {hasJoined ? "Joined" : project.members >= project.maxMembers ? "Team Full" : "Request to Join"}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="team">Team</TabsTrigger>
                <TabsTrigger value="updates">Updates</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>About This Project</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-foreground leading-relaxed">{project.longDescription}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Project Goals</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {project.goals.map((goal, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="text-primary font-bold mt-1">✓</span>
                          <span className="text-foreground">{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Skills Needed</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Team Tab */}
              <TabsContent value="team" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Current Team Members</CardTitle>
                    <CardDescription>
                      {project.members} of {project.maxMembers} positions filled
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {project.teamMembers.map((member) => (
                        <div key={member.id} className="flex items-start gap-4 p-4 border border-border rounded-lg">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-primary-foreground font-bold">{member.avatar}</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{member.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{member.role}</p>
                            <div className="flex flex-wrap gap-1">
                              {member.skills.map((skill) => (
                                <span key={skill} className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {project.members < project.maxMembers && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Open Positions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">
                        We're looking for {project.maxMembers - project.members} more team member
                        {project.maxMembers - project.members > 1 ? "s" : ""}!
                      </p>
                      <Button className="w-full" onClick={handleJoinProject} disabled={hasJoined}>
                        {hasJoined ? "You've Requested to Join!" : "Request to Join"}
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Updates Tab */}
              <TabsContent value="updates" className="space-y-4">
                {project.updates.map((update, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{update.title}</CardTitle>
                          <CardDescription>{update.date}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground">{update.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Project Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Team Capacity</p>
                  <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(project.members / project.maxMembers) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    {project.members} of {project.maxMembers} members
                  </p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Category</p>
                  <p className="font-medium text-foreground">{project.category}</p>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Status</p>
                  <p className="font-medium text-foreground">{project.status}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  View Repository
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Project Documentation
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Contact Lead
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
