"use client"

const history = [
  {
    id: 1,
    type: "Earned",
    description: "Donated organic waste",
    credits: "+50",
    date: "Today",
    color: "text-success",
  },
  {
    id: 2,
    type: "Redeemed",
    description: "10% marketplace discount",
    credits: "-100",
    date: "Yesterday",
    color: "text-primary",
  },
  {
    id: 3,
    type: "Earned",
    description: "Referred a friend",
    credits: "+200",
    date: "2 days ago",
    color: "text-success",
  },
  {
    id: 4,
    type: "Earned",
    description: "Participated in eco-event",
    credits: "+150",
    date: "3 days ago",
    color: "text-success",
  },
  {
    id: 5,
    type: "Redeemed",
    description: "Free delivery",
    credits: "-50",
    date: "1 week ago",
    color: "text-primary",
  },
]

export default function RedemptionHistory() {
  return (
    <section className="section-padding bg-background border-t border-neutral">
      <div className="container-max">
        <h2 className="text-3xl font-bold text-foreground mb-8">Recent Activity</h2>

        <div className="bg-neutral rounded-xl border border-neutral-dark/10 overflow-hidden">
          <div className="divide-y divide-neutral-dark/10">
            {history.map((item) => (
              <div
                key={item.id}
                className="p-6 flex items-center justify-between hover:bg-background/50 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{item.description}</p>
                  <p className="text-sm text-neutral-dark">{item.date}</p>
                </div>
                <span className={`text-lg font-bold ${item.color}`}>{item.credits}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
