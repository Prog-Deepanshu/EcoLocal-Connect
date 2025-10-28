"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import WasteHubHero from "@/components/waste-hub/hero"
import WasteCategories from "@/components/waste-hub/waste-categories"
import EcoCreditsInfo from "@/components/waste-hub/eco-credits-info"
import DonationForm from "@/components/waste-hub/donation-form"
import { useState } from "react"

export default function WasteHubPage() {
  const [userCredits, setUserCredits] = useState(450)

  return (
    <main className="min-h-screen">
      <Navigation />
      <WasteHubHero userCredits={userCredits} />
      <WasteCategories />
      <EcoCreditsInfo />
      <DonationForm onDonate={(credits) => setUserCredits(userCredits + credits)} />
      <Footer />
    </main>
  )
}
