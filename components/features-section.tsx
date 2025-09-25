import { Card, CardContent } from "@/components/ui/card"
import { Users, MessageSquare, Target, TrendingUp, Calendar, Shield } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Users,
      title: "Smart Matching",
      description:
        "AI-powered algorithm connects you with mentors based on your goals, interests, and career aspirations.",
    },
    {
      icon: MessageSquare,
      title: "Real-time Communication",
      description:
        "Chat, video calls, and screen sharing tools to facilitate meaningful conversations with your mentor.",
    },
    {
      icon: Target,
      title: "Goal Tracking",
      description: "Set career milestones and track your progress with personalized roadmaps and actionable insights.",
    },
    {
      icon: TrendingUp,
      title: "Career Analytics",
      description: "Get data-driven insights about your career growth and industry trends to make informed decisions.",
    },
    {
      icon: Calendar,
      title: "Flexible Scheduling",
      description: "Book sessions that fit your schedule with integrated calendar management and automated reminders.",
    },
    {
      icon: Shield,
      title: "Verified Mentors",
      description:
        "All mentors are thoroughly vetted professionals with proven track records in their respective fields.",
    },
  ]

  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Everything You Need to <span className="text-primary">Accelerate Your Career</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform provides comprehensive tools and features designed to create meaningful mentor-student
            relationships that drive real career outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/50"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
