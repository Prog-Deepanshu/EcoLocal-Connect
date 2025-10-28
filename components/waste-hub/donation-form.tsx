"use client"

import { useState } from "react"
import { Leaf, Package, Droplet, Zap, Plus, Minus } from "lucide-react"

interface DonationFormProps {
  onDonate: (credits: number) => void
}

export default function DonationForm({ onDonate }: DonationFormProps) {
  const [donations, setDonations] = useState({
    organic: 0,
    plastic: 0,
    paper: 0,
    metal: 0,
  })

  const wasteTypes = [
    { key: "organic", label: "Organic Waste", icon: Leaf, creditsPerUnit: 10 },
    { key: "plastic", label: "Plastic Waste", icon: Package, creditsPerUnit: 15 },
    { key: "paper", label: "Paper & Cardboard", icon: Droplet, creditsPerUnit: 5 },
    { key: "metal", label: "Metal & E-Waste", icon: Zap, creditsPerUnit: 20 },
  ]

  const updateDonation = (key: string, value: number) => {
    setDonations((prev) => ({
      ...prev,
      [key]: Math.max(0, value),
    }))
  }

  const calculateTotalCredits = () => {
    return donations.organic * 10 + donations.plastic * 15 + donations.paper * 5 + donations.metal * 20
  }

  const handleSubmit = () => {
    const totalCredits = calculateTotalCredits()
    if (totalCredits > 0) {
      onDonate(totalCredits)
      setDonations({ organic: 0, plastic: 0, paper: 0, metal: 0 })
      alert(`Congratulations! You earned ${totalCredits} EcoCredits!`)
    }
  }

  return (
    <section className="section-padding bg-background border-t border-neutral">
      <div className="container-max">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Donate Waste & Earn Credits</h2>

          <div className="bg-neutral rounded-xl p-8 space-y-6">
            {wasteTypes.map((waste) => {
              const Icon = waste.icon
              return (
                <div key={waste.key} className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{waste.label}</p>
                      <p className="text-xs text-neutral-dark">{waste.creditsPerUnit} credits per unit</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateDonation(waste.key, donations[waste.key as keyof typeof donations] - 1)}
                      className="p-2 bg-background rounded-lg hover:bg-neutral-dark/10 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      value={donations[waste.key as keyof typeof donations]}
                      onChange={(e) => updateDonation(waste.key, Number.parseInt(e.target.value) || 0)}
                      className="w-16 text-center py-2 bg-background border border-neutral-dark/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                    <button
                      onClick={() => updateDonation(waste.key, donations[waste.key as keyof typeof donations] + 1)}
                      className="p-2 bg-background rounded-lg hover:bg-neutral-dark/10 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )
            })}

            {/* Summary */}
            <div className="border-t border-neutral-dark/20 pt-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-foreground">Total EcoCredits</span>
                <span className="text-3xl font-bold text-success">{calculateTotalCredits()}</span>
              </div>

              <button
                onClick={handleSubmit}
                disabled={calculateTotalCredits() === 0}
                className="w-full py-3 bg-success text-white rounded-lg font-semibold hover:bg-success/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Donation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
