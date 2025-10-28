import { Gift, Zap, Award, TrendingUp } from "lucide-react"

const benefits = [
  {
    icon: Gift,
    title: "Marketplace Discounts",
    description: "Use credits for 5-20% off on sustainable products",
  },
  {
    icon: Award,
    title: "Exclusive Rewards",
    description: "Unlock special items and early access to new products",
  },
  {
    icon: TrendingUp,
    title: "Tier Benefits",
    description: "Reach higher tiers for better rewards and perks",
  },
  {
    icon: Zap,
    title: "Bonus Multipliers",
    description: "Earn 2x credits during special eco-events",
  },
]

export default function EcoCreditsInfo() {
  return (
    <section className="section-padding bg-success/5">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">EcoCredits Benefits</h2>
          <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
            Your EcoCredits unlock exclusive rewards and help you save while supporting sustainability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="bg-background rounded-xl p-6 border border-neutral hover:border-success/30 transition-colors"
              >
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-success" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-neutral-dark">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
