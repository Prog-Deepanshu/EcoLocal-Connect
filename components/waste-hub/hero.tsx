import { Recycle, TrendingUp } from "lucide-react"

interface WasteHubHeroProps {
  userCredits: number
}

export default function WasteHubHero({ userCredits }: WasteHubHeroProps) {
  return (
    <section className="section-padding bg-gradient-to-br from-success/10 to-accent/10 border-b border-neutral">
      <div className="container-max">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Turn Waste into <span className="text-success">EcoCredits</span>
            </h1>
            <p className="text-lg text-neutral-dark">
              Donate segregated waste and earn credits redeemable for discounts on sustainable products. Every donation
              helps build a circular economy.
            </p>

            <div className="bg-background rounded-xl p-6 border border-neutral space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-neutral-dark">Your EcoCredits Balance</span>
                <span className="text-3xl font-bold text-success">{userCredits}</span>
              </div>
              <div className="w-full bg-neutral rounded-full h-2">
                <div
                  className="bg-success h-2 rounded-full transition-all"
                  style={{ width: `${Math.min((userCredits / 1000) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-neutral-dark">{1000 - userCredits} credits until next reward tier</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-success/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 h-64">
              <Recycle className="w-12 h-12 text-success" />
              <h3 className="font-semibold text-foreground">Segregate Waste</h3>
              <p className="text-sm text-neutral-dark">Separate organic, plastic, paper, metal</p>
            </div>
            <div className="bg-accent/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 h-64">
              <TrendingUp className="w-12 h-12 text-accent" />
              <h3 className="font-semibold text-foreground">Earn Credits</h3>
              <p className="text-sm text-neutral-dark">Get rewarded for each donation</p>
            </div>
            <div className="bg-primary/10 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 h-64 col-span-2">
              <Recycle className="w-12 h-12 text-primary" />
              <h3 className="font-semibold text-foreground">Redeem & Shop</h3>
              <p className="text-sm text-neutral-dark">Use credits for marketplace discounts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
