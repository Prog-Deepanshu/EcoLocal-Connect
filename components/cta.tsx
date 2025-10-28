import Link from "next/link"

export default function CTA() {
  return (
    <section className="section-padding bg-primary text-white">
      <div className="container-max text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">Ready to Make a Difference?</h2>
        <p className="text-lg text-primary-light max-w-2xl mx-auto">
          Join thousands of users supporting local communities and building a sustainable future. Start shopping,
          selling, or earning EcoCredits today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/marketplace"
            className="px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-neutral transition-colors"
          >
            Browse Marketplace
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  )
}
