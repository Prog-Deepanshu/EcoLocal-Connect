"use client"

import { Star, MapPin, Leaf } from "lucide-react"
import { useMemo } from "react"

interface Product {
  id: string
  name: string
  seller: string
  price: number
  rating: number
  reviews: number
  category: string
  image: string
  distance: string
  isEco: boolean
  description: string
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Organic Tomatoes",
    seller: "Green Valley Farm",
    price: 120,
    rating: 4.8,
    reviews: 234,
    category: "organic",
    image: "/organic-tomatoes.png",
    distance: "2.3 km",
    isEco: true,
    description: "Fresh organic tomatoes from local farm",
  },
  {
    id: "2",
    name: "Handmade Ceramic Pot",
    seller: "Artisan Studio",
    price: 450,
    rating: 4.9,
    reviews: 156,
    category: "handmade",
    image: "/ceramic-pot.png",
    distance: "1.8 km",
    isEco: true,
    description: "Beautiful handcrafted ceramic planter",
  },
  {
    id: "3",
    name: "Recycled Plastic Tiles",
    seller: "EcoTiles Co.",
    price: 280,
    rating: 4.7,
    reviews: 89,
    category: "recycled",
    image: "/recycled-tiles.jpg",
    distance: "3.1 km",
    isEco: true,
    description: "Durable tiles made from recycled plastic",
  },
  {
    id: "4",
    name: "Organic Coffee Beans",
    seller: "Mountain Roasters",
    price: 350,
    rating: 4.6,
    reviews: 312,
    category: "organic",
    image: "/pile-of-coffee-beans.png",
    distance: "4.2 km",
    isEco: true,
    description: "Premium organic coffee from local roasters",
  },
  {
    id: "5",
    name: "Handwoven Basket",
    seller: "Craft Collective",
    price: 280,
    rating: 4.8,
    reviews: 145,
    category: "handmade",
    image: "/woven-basket.png",
    distance: "2.9 km",
    isEco: true,
    description: "Traditional handwoven storage basket",
  },
  {
    id: "6",
    name: "Compost Bin",
    seller: "GreenCycle",
    price: 1200,
    rating: 4.9,
    reviews: 267,
    category: "recycled",
    image: "/outdoor-compost-bin.png",
    distance: "1.5 km",
    isEco: true,
    description: "Eco-friendly home composting system",
  },
  {
    id: "7",
    name: "Local Honey",
    seller: "Bee Happy Farm",
    price: 180,
    rating: 4.7,
    reviews: 198,
    category: "local-produce",
    image: "/golden-honey-jar.png",
    distance: "5.1 km",
    isEco: true,
    description: "Pure raw honey from local beekeepers",
  },
  {
    id: "8",
    name: "Eco Delivery Service",
    seller: "GreenCourier",
    price: 50,
    rating: 4.8,
    reviews: 421,
    category: "services",
    image: "/delivery-bike.jpg",
    distance: "0.5 km",
    isEco: true,
    description: "Fast eco-friendly delivery on bicycle",
  },
]

interface ProductGridProps {
  searchQuery: string
  category: string
}

export default function ProductGrid({ searchQuery, category }: ProductGridProps) {
  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesSearch =
        searchQuery === "" ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.seller.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = category === "all" || product.category === category

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, category])

  return (
    <div>
      <p className="text-neutral-dark mb-8">
        Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> products
      </p>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-lg text-neutral-dark">No products found matching your search.</p>
          <p className="text-sm text-neutral-dark mt-2">Try adjusting your filters or search terms.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-background rounded-xl border border-neutral overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer group"
            >
              {/* Image */}
              <div className="relative h-48 bg-neutral overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                {product.isEco && (
                  <div className="absolute top-3 right-3 bg-success text-white px-3 py-1 rounded-full flex items-center gap-1 text-xs font-semibold">
                    <Leaf className="w-3 h-3" />
                    Eco
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-semibold text-foreground line-clamp-2">{product.name}</h3>
                  <p className="text-xs text-neutral-dark mt-1">{product.seller}</p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="text-sm font-semibold text-foreground">{product.rating}</span>
                  </div>
                  <span className="text-xs text-neutral-dark">({product.reviews})</span>
                </div>

                {/* Distance */}
                <div className="flex items-center gap-1 text-xs text-neutral-dark">
                  <MapPin className="w-3 h-3" />
                  <span>{product.distance}</span>
                </div>

                {/* Price & Button */}
                <div className="flex items-center justify-between pt-2 border-t border-neutral">
                  <div>
                    <p className="text-xs text-neutral-dark">Price</p>
                    <p className="text-lg font-bold text-primary">₹{product.price}</p>
                  </div>
                  <button className="px-3 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-light transition-colors">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
