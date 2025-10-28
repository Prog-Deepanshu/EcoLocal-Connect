import { TrendingUp, Users, Leaf, Zap } from "lucide-react"

const impacts = [
  {
    icon: Users,
    number: "50,000+",
    label: "Active Users",
    description: "Growing community of conscious consumers",
  },
  {
    icon: Leaf,
    number: "500+",
    label: "Local Sellers",
    description: "Artisans and producers supported",
  },
  {
    icon: TrendingUp,
    number: "50 Tons",
    label: "Waste Recycled",
    description: "Environmental impact achieved",
  },
  {
    icon: Zap,
    number: "2M+",
    label: "EcoCredits Earned",
    description: "Community rewards distributed",
  },
]

export default function Impact() {
  return (
    <section className="section-padding bg-primary/5">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Impact</h2>
          <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
            Together, we're creating measurable change in our communities and environment.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {impacts.map((impact, index) => {
            const Icon = impact.icon
            return (
              <div key={index} className="bg-background rounded-xl p-6 border border-neutral text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold text-primary mb-2">{impact.number}</p>
                <p className="font-semibold text-foreground mb-2">{impact.label}</p>
                <p className="text-sm text-neutral-dark">{impact.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
