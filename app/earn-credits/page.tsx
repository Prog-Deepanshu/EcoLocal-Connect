"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import EarnCreditsHero from "@/components/earn-credits/hero"
import RedemptionOptions from "@/components/earn-credits/redemption-options"
import UserStats from "@/components/earn-credits/user-stats"
import RedemptionHistory from "@/components/earn-credits/redemption-history"

export default function EarnCreditsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <EarnCreditsHero />
      <UserStats />
      <RedemptionOptions />
      <RedemptionHistory />
      <Footer />
    </main>
  )
}
