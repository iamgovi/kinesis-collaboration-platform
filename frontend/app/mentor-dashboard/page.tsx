"use client"

import { useState } from "react"
import { LoggedInHeader } from "@/components/logged-in-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle2, XCircle, MessageSquare } from "lucide-react"

interface MentorshipRequest {
  id: string
  projectTitle: string
  description: string
  requestedBy: string
}

interface MenteeProject {
  id: string
  title: string
  description: string
  teamMembers: string[]
}

type AvailabilityStatus = "available" | "limited" | "unavailable"

export default function MentorDashboard() {
  const [requests, setRequests] = useState<MentorshipRequest[]>([
    {
      id: "1",
      projectTitle: "AI-Powered Study Assistant",
      description: "Building an intelligent tutoring system using machine learning",
      requestedBy: "Sarah Chen",
    },
    {
      id: "2",
      projectTitle: "Sustainable Campus App",
      description: "Mobile app to track and reduce campus carbon footprint",
      requestedBy: "Marcus Johnson",
    },
  ])

  const [menteeProjects, setMenteeProjects] = useState<MenteeProject[]>([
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
  ])

  const [availability, setAvailability] = useState<AvailabilityStatus>("available")

  const handleAcceptRequest = (id: string) => {
    setRequests(requests.filter((r) => r.id !== id))
  }

  const handleDeclineRequest = (id: string) => {
    setRequests(requests.filter((r) => r.id !== id))
  }

  const getAvailabilityColor = (status: AvailabilityStatus) => {
    switch (status) {
      case "available":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "limited":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "unavailable":
        return "bg-red-500/20 text-red-400 border-red-500/30"
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <LoggedInHeader userName="Dr. Smith" hideNavLinks={true} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Section A: Pending Mentorship Requests */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-6">Pending Mentorship Requests</h2>

              {requests.length === 0 ? (
                <Card className="p-8 text-center">
                  <p className="text-muted-foreground">No pending mentorship requests.</p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {requests.map((request) => (
                    <Card
                      key={request.id}
                      className="p-6 border border-border hover:border-primary/50 transition-colors"
                    >
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground mb-2">{request.projectTitle}</h3>
                          <p className="text-muted-foreground text-sm">{request.description}</p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-border">
                          <p className="text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">Requested by:</span> {request.requestedBy}
                          </p>

                          <div className="flex gap-3">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeclineRequest(request.id)}
                              className="gap-2"
                            >
                              <XCircle className="w-4 h-4" />
                              Decline
                            </Button>
                            <Button size="sm" onClick={() => handleAcceptRequest(request.id)} className="gap-2">
                              <CheckCircle2 className="w-4 h-4" />
                              Accept
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </section>

            {/* Section B: My Current Mentees / Projects */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-6">My Current Projects</h2>

              {menteeProjects.length === 0 ? (
                <Card className="p-8 text-center">
                  <p className="text-muted-foreground">You are not currently mentoring any projects.</p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {menteeProjects.map((project) => (
                    <Card
                      key={project.id}
                      className="p-6 border border-border hover:border-primary/50 transition-colors"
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
                    </Card>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Right Sidebar */}
          <div>
            {/* Section C: Manage Your Availability */}
            <section className="sticky top-24">
              <Card className="p-6 border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-6">My Availability</h3>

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
                        onChange={(e) => setAvailability(e.target.value as AvailabilityStatus)}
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
                <div className={`mt-6 p-3 rounded-lg border ${getAvailabilityColor(availability)}`}>
                  <p className="text-sm font-medium">
                    Status: <span className="capitalize">{availability}</span>
                  </p>
                </div>
              </Card>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
