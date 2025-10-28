import { TrendingUp, Award, Zap } from "lucide-react"

export default function EarnCreditsHero() {
  return (
    <section className="section-padding bg-gradient-to-br from-success/10 to-primary/10 border-b border-neutral">
      <div className="container-max">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Earn <span className="text-success">EcoCredits</span> & Unlock Rewards
          </h1>
          <p className="text-lg text-neutral-dark mb-8">
            Multiple ways to earn credits: donate waste, make purchases, refer friends, and participate in eco-events.
            Redeem them for discounts, exclusive products, and special perks.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 bg-background rounded-lg p-4 border border-neutral">
              <TrendingUp className="w-6 h-6 text-success flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-dark">Earn Rate</p>
                <p className="font-semibold text-foreground">1 credit = ₹1 value</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background rounded-lg p-4 border border-neutral">
              <Award className="w-6 h-6 text-primary flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-dark">Tier System</p>
                <p className="font-semibold text-foreground">Bronze to Platinum</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background rounded-lg p-4 border border-neutral">
              <Zap className="w-6 h-6 text-accent flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-dark">Bonus Events</p>
                <p className="font-semibold text-foreground">2x multipliers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
