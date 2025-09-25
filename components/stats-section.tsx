export function StatsSection() {
  const stats = [
    {
      value: "10,000+",
      label: "Students Connected",
      description: "Successful mentor-student matches",
    },
    {
      value: "500+",
      label: "Industry Mentors",
      description: "From top companies worldwide",
    },
    {
      value: "95%",
      label: "Success Rate",
      description: "Students achieve career goals",
    },
    {
      value: "2.5x",
      label: "Faster Growth",
      description: "Career advancement speed",
    },
  ]

  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Trusted by Students Worldwide</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of students who have accelerated their careers through meaningful mentorship connections.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-4xl lg:text-5xl font-bold text-primary">{stat.value}</div>
              <div className="text-lg font-semibold text-foreground">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Company Logos */}
        <div className="mt-20">
          <p className="text-center text-muted-foreground mb-8">Our mentors work at leading companies</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {["Google", "Microsoft", "Apple", "Meta", "Netflix", "Amazon", "Tesla", "Spotify"].map((company) => (
              <div key={company} className="text-2xl font-bold text-muted-foreground">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
