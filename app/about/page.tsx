import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AboutHero from "@/components/about/hero"
import Mission from "@/components/about/mission"
import Team from "@/components/about/team"
import Impact from "@/components/about/impact"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <AboutHero />
      <Mission />
      <Impact />
      <Team />
      <Footer />
    </main>
  )
}
