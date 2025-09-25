import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Alex Chen",
      role: "Software Engineering Student",
      company: "Stanford University",
      image: "/young-asian-male-student.jpg",
      content:
        "My mentor helped me land a software engineering internship at Google. The personalized guidance and industry insights were invaluable.",
      rating: 5,
    },
    {
      name: "Maria Rodriguez",
      role: "Marketing Graduate",
      company: "UCLA",
      image: "/young-latina-female-graduate.jpg",
      content:
        "Through Tora Connect, I found a mentor who not only guided my career but became a lifelong professional connection.",
      rating: 5,
    },
    {
      name: "David Kim",
      role: "Business Student",
      company: "Wharton School",
      image: "/young-korean-male-business-student.jpg",
      content:
        "The platform made it easy to connect with executives in my field. I received practical advice that accelerated my career by years.",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Success Stories from Our <span className="text-primary">Community</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear from students who have transformed their careers through meaningful mentorship connections.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/50 hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-foreground leading-relaxed">"{testimonial.content}"</p>

                <div className="flex items-center space-x-3 pt-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
