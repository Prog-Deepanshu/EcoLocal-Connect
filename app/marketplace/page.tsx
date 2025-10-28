"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import MarketplaceHero from "@/components/marketplace/hero"
import ProductGrid from "@/components/marketplace/product-grid"
import VoiceSearch from "@/components/marketplace/voice-search"
import { useState } from "react"

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  return (
    <main className="min-h-screen">
      <Navigation />
      <MarketplaceHero />
      <VoiceSearch onSearch={setSearchQuery} />

      <section className="section-padding bg-background">
        <div className="container-max">
          {/* Category Filter */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Browse by Category</h2>
            <div className="flex flex-wrap gap-3">
              {["all", "organic", "handmade", "recycled", "local-produce", "services"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-primary text-white"
                      : "bg-neutral text-foreground hover:bg-neutral-dark/20"
                  }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1).replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <ProductGrid searchQuery={searchQuery} category={selectedCategory} />
        </div>
      </section>

      <Footer />
    </main>
  )
}
