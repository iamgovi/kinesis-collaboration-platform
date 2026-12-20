"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { LoggedInHeader } from "@/components/logged-in-header"

interface Mentor {
  id: string
  name: string
  title: string
  expertise: string[]
  bio: string
  university: string
  availability: "Available" | "Limited" | "Unavailable"
  mentees: number
  maxMentees: number
  avatar: string
}

const mockMentors: Mentor[] = [
  {
    id: "1",
    name: "Dr. Sarah Chen",
    title: "AI/ML Research Lead",
    expertise: ["Machine Learning", "Python", "Research", "Data Science"],
    bio: "10+ years in AI research. Passionate about mentoring the next generation of ML engineers.",
    university: "Stanford University",
    availability: "Available",
    mentees: 2,
    maxMentees: 5,
    avatar: "SC",
  },
  {
    id: "2",
    name: "Marcus Johnson",
    title: "Full-Stack Engineer",
    expertise: ["React", "Node.js", "System Design", "DevOps"],
    bio: "Built products at multiple startups. Love helping junior developers grow their skills.",
    university: "UC Berkeley",
    availability: "Available",
    mentees: 3,
    maxMentees: 4,
    avatar: "MJ",
  },
  {
    id: "3",
    name: "Emma Rodriguez",
    title: "Product Designer",
    expertise: ["UI/UX Design", "Figma", "Design Systems", "User Research"],
    bio: "Design lead at tech companies. Mentor designers on building user-centered products.",
    university: "Carnegie Mellon",
    availability: "Limited",
    mentees: 4,
    maxMentees: 4,
    avatar: "ER",
  },
  {
    id: "4",
    name: "James Wilson",
    title: "Startup Founder & CEO",
    expertise: ["Entrepreneurship", "Business Strategy", "Fundraising", "Leadership"],
    bio: "Founded 2 successful startups. Help students navigate the startup journey.",
    university: "MIT",
    availability: "Available",
    mentees: 1,
    maxMentees: 3,
    avatar: "JW",
  },
  {
    id: "5",
    name: "Lisa Park",
    title: "Data Science Manager",
    expertise: ["Data Science", "Analytics", "SQL", "Statistics"],
    bio: "Lead data teams at Fortune 500 companies. Mentor aspiring data scientists.",
    university: "Harvard",
    availability: "Available",
    mentees: 2,
    maxMentees: 5,
    avatar: "LP",
  },
  {
    id: "6",
    name: "Alex Thompson",
    title: "Mobile App Developer",
    expertise: ["React Native", "iOS", "Android", "Mobile Architecture"],
    bio: "Published 15+ apps on app stores. Help developers build scalable mobile apps.",
    university: "Stanford University",
    availability: "Limited",
    mentees: 3,
    maxMentees: 3,
    avatar: "AT",
  },
]

export default function MentorsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedExpertise, setSelectedExpertise] = useState("All")
  const [selectedAvailability, setSelectedAvailability] = useState("All")

  const allExpertise = [
    "All",
    "Machine Learning",
    "React",
    "Node.js",
    "UI/UX Design",
    "Entrepreneurship",
    "Data Science",
    "Mobile Development",
  ]
  const availabilityOptions = ["All", "Available", "Limited", "Unavailable"]

  const filteredMentors = mockMentors.filter((mentor) => {
    const matchesSearch =
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.expertise.some((exp) => exp.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesExpertise = selectedExpertise === "All" || mentor.expertise.includes(selectedExpertise)
    const matchesAvailability = selectedAvailability === "All" || mentor.availability === selectedAvailability
    return matchesSearch && matchesExpertise && matchesAvailability
  })

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "Available":
        return "bg-green-500/10 text-green-400 border-green-900"
      case "Limited":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-900"
      case "Unavailable":
        return "bg-red-500/10 text-red-400 border-red-900"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <LoggedInHeader userName="Alex Johnson" onLogout={() => console.log("Logout")} />

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">Find a Mentor</h1>
          <p className="text-lg text-muted-foreground">
            Connect with experienced professionals who can guide your journey
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search mentors by name, title, or expertise..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-card border-border pl-4 py-6 text-base"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Expertise:</span>
              {allExpertise.map((expertise) => (
                <Button
                  key={expertise}
                  variant={selectedExpertise === expertise ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedExpertise(expertise)}
                  className="rounded-full"
                >
                  {expertise}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Availability:</span>
              {availabilityOptions.map((option) => (
                <Button
                  key={option}
                  variant={selectedAvailability === option ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedAvailability(option)}
                  className="rounded-full"
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Mentors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.length > 0 ? (
            filteredMentors.map((mentor) => (
              <Card key={mentor.id} className="border-border hover:shadow-lg transition-shadow flex flex-col">
                <CardHeader>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-primary-foreground">{mentor.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{mentor.name}</CardTitle>
                      <CardDescription className="text-sm">{mentor.title}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{mentor.university}</span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full border ${getAvailabilityColor(mentor.availability)}`}
                    >
                      {mentor.availability}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <p className="text-sm text-muted-foreground">{mentor.bio}</p>

                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">Expertise</p>
                    <div className="flex flex-wrap gap-1">
                      {mentor.expertise.map((exp) => (
                        <span key={exp} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-2">Mentees</p>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">
                        {mentor.mentees}/{mentor.maxMentees}
                      </span>
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${(mentor.mentees / mentor.maxMentees) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      disabled={mentor.mentees >= mentor.maxMentees}
                    >
                      {mentor.mentees >= mentor.maxMentees ? "Full" : "Request"}
                    </Button>
                    <Button size="sm" className="flex-1">
                      Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground mb-4">No mentors found matching your criteria</p>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedExpertise("All")
                  setSelectedAvailability("All")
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
