"use client"

import { Award, TrendingUp, Gift, Zap } from "lucide-react"

export default function UserStats() {
  const stats = [
    { icon: Award, label: "Current Tier", value: "Silver", color: "text-primary" },
    { icon: TrendingUp, label: "Total Earned", value: "2,450", color: "text-success" },
    { icon: Gift, label: "Redeemed", value: "1,200", color: "text-accent" },
    { icon: Zap, label: "Current Balance", value: "1,250", color: "text-warning" },
  ]

  return (
    <section className="section-padding bg-background">
      <div className="container-max">
        <h2 className="text-2xl font-bold text-foreground mb-8">Your EcoCredits Stats</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-neutral rounded-xl p-6 border border-neutral-dark/10">
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <p className="text-sm text-neutral-dark mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Tier Progress */}
        <div className="mt-12 bg-neutral rounded-xl p-8 border border-neutral-dark/10">
          <h3 className="font-semibold text-foreground mb-6">Tier Progress</h3>
          <div className="space-y-4">
            {[
              { tier: "Bronze", min: 0, max: 500, current: false },
              { tier: "Silver", min: 500, max: 1500, current: true },
              { tier: "Gold", min: 1500, max: 3000, current: false },
              { tier: "Platinum", min: 3000, max: 5000, current: false },
            ].map((tier, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-foreground">{tier.tier}</span>
                  <span className="text-xs text-neutral-dark">
                    {tier.min} - {tier.max} credits
                  </span>
                </div>
                <div className="w-full bg-background rounded-full h-3 border border-neutral-dark/20">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      tier.current ? "bg-primary w-1/2" : "bg-neutral-dark/20 w-0"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
