import { ArrowRight } from "lucide-react"

const steps = [
  {
    number: "1",
    title: "Sign Up",
    description: "Create your account and choose your role: Buyer, Seller, or Waste Contributor.",
  },
  {
    number: "2",
    title: "Use Voice or Browse",
    description: "List products by speaking or search for sustainable goods using voice commands.",
  },
  {
    number: "3",
    title: "Connect & Trade",
    description: "Find local sellers, artisans, and recyclers. Make purchases or donations.",
  },
  {
    number: "4",
    title: "Earn & Redeem",
    description: "Earn EcoCredits from waste donations and use them for discounts on purchases.",
  },
]

export default function HowItWorks() {
  return (
    <section className="section-padding bg-primary/5">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
            Get started in four simple steps and join the sustainable marketplace revolution.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-background rounded-xl p-6 border border-neutral-dark/10 h-full">
                <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-neutral-dark">{step.description}</p>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
