import { Gift, Zap, Percent, Truck } from "lucide-react"

const options = [
  {
    icon: Percent,
    title: "Marketplace Discount",
    description: "Get 10% off on any purchase",
    cost: "100 credits",
    color: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    icon: Gift,
    title: "Exclusive Product",
    description: "Limited edition eco-friendly item",
    cost: "250 credits",
    color: "bg-success/10",
    iconColor: "text-success",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Free eco-friendly delivery",
    cost: "50 credits",
    color: "bg-accent/10",
    iconColor: "text-accent",
  },
  {
    icon: Zap,
    title: "Premium Membership",
    description: "1 month of premium benefits",
    cost: "500 credits",
    color: "bg-warning/10",
    iconColor: "text-warning",
  },
]

export default function RedemptionOptions() {
  return (
    <section className="section-padding bg-success/5">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-foreground mb-12">Redeem Your Credits</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {options.map((option, index) => {
            const Icon = option.icon
            return (
              <div key={index} className={`${option.color} rounded-xl p-6 border border-neutral-dark/10`}>
                <div className={`w-12 h-12 ${option.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${option.iconColor}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{option.title}</h3>
                <p className="text-sm text-neutral-dark mb-6">{option.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-neutral-dark/10">
                  <span className="text-sm font-semibold text-foreground">{option.cost}</span>
                  <button className="px-3 py-1 bg-primary text-white rounded-lg text-xs font-semibold hover:bg-primary-light transition-colors">
                    Redeem
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
