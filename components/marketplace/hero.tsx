import { Mic, Search } from "lucide-react"

export default function MarketplaceHero() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/10 to-accent/10 border-b border-neutral">
      <div className="container-max">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Discover Local <span className="text-primary">Sustainable Goods</span>
          </h1>
          <p className="text-lg text-neutral-dark mb-8">
            Shop from local producers, artisans, and recyclers. Use voice commands to find eco-friendly products in your
            area.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2 text-sm text-neutral-dark">
              <Mic className="w-5 h-5 text-primary" />
              <span>Voice-enabled shopping</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-dark">
              <Search className="w-5 h-5 text-primary" />
              <span>Real-time local search</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
