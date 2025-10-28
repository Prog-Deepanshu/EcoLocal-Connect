import { Leaf, Users, Globe } from "lucide-react"

export default function AboutHero() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/10 to-accent/10 border-b border-neutral">
      <div className="container-max">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Building a Sustainable Future, <span className="text-primary">One Community at a Time</span>
          </h1>
          <p className="text-lg text-neutral-dark mb-8">
            EcoLocal is a voice-based marketplace connecting local producers, artisans, and recyclers with conscious
            consumers. We believe in the power of local communities to create sustainable change.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4">
              <Leaf className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Eco-Conscious</h3>
                <p className="text-sm text-neutral-dark">Every transaction supports sustainable practices</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Users className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Community-Driven</h3>
                <p className="text-sm text-neutral-dark">Empowering local entrepreneurs and artisans</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Globe className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">Globally Inspired</h3>
                <p className="text-sm text-neutral-dark">Scaling local solutions worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
