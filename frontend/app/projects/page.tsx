"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { LoggedInHeader } from "@/components/logged-in-header"

interface Project {
  id: string
  title: string
  description: string
  category: string
  status: "Active" | "Recruiting" | "Completed"
  members: number
  maxMembers: number
  skills: string[]
  image: string
}

const mockProjects: Project[] = [
  {
    id: "1",
    title: "AI Chat Platform",
    description: "Building a collaborative AI chat tool for teams with real-time collaboration features",
    category: "AI/ML",
    status: "Recruiting",
    members: 3,
    maxMembers: 5,
    skills: ["React", "Node.js", "Python", "OpenAI API"],
    image: "/ai-chat-platform.jpg",
  },
  {
    id: "2",
    title: "Design System",
    description: "Creating a comprehensive design system and component library for startups",
    category: "Design",
    status: "Active",
    members: 2,
    maxMembers: 4,
    skills: ["Figma", "React", "TypeScript", "Tailwind CSS"],
    image: "/design-system-abstract.png",
  },
  {
    id: "3",
    title: "Mobile Fitness App",
    description: "Cross-platform fitness tracking app with social features and workout plans",
    category: "Mobile",
    status: "Recruiting",
    members: 4,
    maxMembers: 6,
    skills: ["React Native", "Firebase", "UI/UX Design"],
    image: "/fitness-app-interface.png",
  },
  {
    id: "4",
    title: "Data Visualization Dashboard",
    description: "Interactive dashboard for visualizing complex datasets with real-time updates",
    category: "Data Science",
    status: "Active",
    members: 2,
    maxMembers: 3,
    skills: ["D3.js", "Python", "PostgreSQL", "React"],
    image: "/data-dashboard.jpg",
  },
  {
    id: "5",
    title: "Sustainability Tracker",
    description: "Web app to help students track and reduce their carbon footprint",
    category: "Web",
    status: "Recruiting",
    members: 1,
    maxMembers: 4,
    skills: ["Next.js", "Supabase", "Tailwind CSS"],
    image: "/sustainability-app.jpg",
  },
  {
    id: "6",
    title: "Open Source CLI Tool",
    description: "Developer tool for automating common development workflows",
    category: "DevTools",
    status: "Active",
    members: 5,
    maxMembers: 8,
    skills: ["TypeScript", "Node.js", "CLI", "Testing"],
    image: "/cli-tool.jpg",
  },
]

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedStatus, setSelectedStatus] = useState("All")

  const categories = ["All", "AI/ML", "Design", "Mobile", "Data Science", "Web", "DevTools"]
  const statuses = ["All", "Active", "Recruiting", "Completed"]

  const filteredProjects = mockProjects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory
    const matchesStatus = selectedStatus === "All" || project.status === selectedStatus
    return matchesSearch && matchesCategory && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-500/10 text-green-400 border-green-900"
      case "Recruiting":
        return "bg-blue-500/10 text-blue-400 border-blue-900"
      case "Completed":
        return "bg-gray-500/10 text-gray-400 border-gray-900"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <LoggedInHeader userName="Alex Johnson" onLogout={() => console.log("Logout")} />

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header with Create Button */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Discover Projects</h1>
            <p className="text-lg text-muted-foreground">Find projects that match your skills and interests</p>
          </div>
          <Link href="/projects/create">
            <Button size="lg">Create New Project</Button>
          </Link>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-card border-border pl-4 py-6 text-base"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Category:</span>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Status:</span>
              {statuses.map((status) => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                  className="rounded-full"
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <Card className="h-full border-border hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="w-full h-40 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden rounded-t-lg">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
                      <span
                        className={`text-xs px-2 py-1 rounded-full border whitespace-nowrap ${getStatusColor(
                          project.status,
                        )}`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {project.members}/{project.maxMembers} members
                      </span>
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${(project.members / project.maxMembers) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {project.skills.slice(0, 3).map((skill) => (
                        <span key={skill} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                          {skill}
                        </span>
                      ))}
                      {project.skills.length > 3 && (
                        <span className="text-xs px-2 py-1 text-muted-foreground">+{project.skills.length - 3}</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground mb-4">No projects found matching your criteria</p>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("All")
                  setSelectedStatus("All")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
