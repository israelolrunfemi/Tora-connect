import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 p-12 lg:p-20">
          {/* Background Pattern */}
          <div className="absolute inset-0 grid-pattern opacity-10" />

          <div className="relative z-10 text-center space-y-8">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
              Ready to Accelerate Your <span className="text-primary">Career Journey?</span>
            </h2>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Join thousands of students who have found their perfect mentors and transformed their professional
              futures.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                Get Started for Free
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                Become a Mentor
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-8 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Free to start</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
