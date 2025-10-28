import Link from "next/link"
import { Leaf, Mic, Recycle } from "lucide-react"

export default function Hero() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container-max">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                From Local Hands to <span className="text-primary">Green Lands</span>
              </h1>
              <p className="text-lg text-neutral-dark">
                Connect with local producers, artisans, and recyclers. Buy sustainable goods, earn EcoCredits, and
                support your community—all through voice-based shopping in your language.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/marketplace" className="btn-primary text-center">
                Explore Marketplace
              </Link>
              <Link href="/waste-hub" className="btn-secondary text-center">
                Start Earning EcoCredits
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-neutral">
              <div>
                <p className="text-2xl font-bold text-primary">500+</p>
                <p className="text-sm text-neutral-dark">Local Sellers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">10K+</p>
                <p className="text-sm text-neutral-dark">Active Users</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">50T</p>
                <p className="text-sm text-neutral-dark">Waste Recycled</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 h-64">
              <Mic className="w-12 h-12 text-primary" />
              <h3 className="font-semibold text-foreground">Voice Shopping</h3>
              <p className="text-sm text-neutral-dark">List & search in your language</p>
            </div>
            <div className="bg-accent/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 h-64">
              <Leaf className="w-12 h-12 text-accent" />
              <h3 className="font-semibold text-foreground">Eco-Friendly</h3>
              <p className="text-sm text-neutral-dark">Sustainable products & delivery</p>
            </div>
            <div className="bg-success/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 h-64 col-span-2">
              <Recycle className="w-12 h-12 text-success" />
              <h3 className="font-semibold text-foreground">Waste-to-Wealth</h3>
              <p className="text-sm text-neutral-dark">Donate waste, earn EcoCredits</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
