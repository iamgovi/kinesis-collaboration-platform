import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ScrollytellingHero } from "@/components/scrollytelling-hero"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">K</span>
            </div>
            <span className="font-bold text-xl text-foreground">Kinesis</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      <ScrollytellingHero />

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Kinesis?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to collaborate and succeed
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "University-Verified Members",
              description:
                "Every member is verified through their university email, ensuring a trusted and secure community.",
            },
            {
              title: "Smart Matching",
              description:
                "Our intelligent filters connect you with projects and collaborators that match your skills and interests.",
            },
            {
              title: "Mentorship Support",
              description:
                "Access guidance from experienced mentors to help your projects succeed and accelerate your growth.",
            },
          ].map((feature, i) => (
            <div key={i} className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow">
              <h3 className="font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-foreground">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of students collaborating on meaningful projects
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/register">
              <Button size="lg" className="px-8">
                Sign Up Now
              </Button>
            </Link>
            <Link href="/projects">
              <Button size="lg" variant="outline" className="px-8 bg-transparent">
                Explore Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
