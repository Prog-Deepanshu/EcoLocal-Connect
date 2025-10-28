import { Smartphone, Users, Zap, MapPin, Award, Leaf } from "lucide-react"

const features = [
  {
    icon: Smartphone,
    title: "Voice-Based LocalKart",
    description: "Sellers speak to list eco-products. Buyers use voice search to find sustainable goods nearby.",
  },
  {
    icon: Zap,
    title: "Waste-to-Wealth System",
    description: "Donate segregated waste and earn EcoCredits redeemable for marketplace discounts.",
  },
  {
    icon: MapPin,
    title: "Local Delivery Network",
    description: "Youth entrepreneurs manage eco-friendly pickups and deliveries in your region.",
  },
  {
    icon: Users,
    title: "Community Marketplace",
    description: "Connect directly with local artisans, producers, and recyclers in your area.",
  },
  {
    icon: Award,
    title: "Recycled Products",
    description: "Shop compost, planters, tiles, and other items made from recycled materials.",
  },
  {
    icon: Leaf,
    title: "Regional Languages",
    description: "Shop in your preferred language with full multilingual support.",
  },
]

export default function Features() {
  return (
    <section className="section-padding bg-background">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose EcoLocal?</h2>
          <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
            A sustainable marketplace designed for local communities, built with voice technology and eco-consciousness.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="p-6 bg-neutral rounded-xl border border-neutral-dark/10 hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-neutral-dark">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
