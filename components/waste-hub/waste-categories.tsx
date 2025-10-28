import { Leaf, Droplet, Package, Zap } from "lucide-react"

const categories = [
  {
    icon: Leaf,
    name: "Organic Waste",
    description: "Food scraps, leaves, garden waste",
    credits: "10-50",
    color: "bg-success/10",
    iconColor: "text-success",
  },
  {
    icon: Package,
    name: "Plastic Waste",
    description: "Bottles, bags, containers",
    credits: "15-75",
    color: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    icon: Droplet,
    name: "Paper & Cardboard",
    description: "Newspapers, boxes, packaging",
    credits: "5-30",
    color: "bg-accent/10",
    iconColor: "text-accent",
  },
  {
    icon: Zap,
    name: "Metal & E-Waste",
    description: "Cans, electronics, batteries",
    credits: "20-100",
    color: "bg-warning/10",
    iconColor: "text-warning",
  },
]

export default function WasteCategories() {
  return (
    <section className="section-padding bg-background">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Waste Categories</h2>
          <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
            Different types of waste earn different amounts of EcoCredits. The more you donate, the more you earn!
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <div key={index} className={`${category.color} rounded-xl p-6 border border-neutral-dark/10`}>
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${category.iconColor}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{category.name}</h3>
                <p className="text-sm text-neutral-dark mb-4">{category.description}</p>
                <div className="pt-4 border-t border-neutral-dark/10">
                  <p className="text-xs text-neutral-dark mb-1">Earn per donation</p>
                  <p className="text-lg font-bold text-primary">{category.credits} credits</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
