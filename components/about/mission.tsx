import { Target, Heart, Zap } from "lucide-react"

export default function Mission() {
  return (
    <section className="section-padding bg-background">
      <div className="container-max">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Mission */}
          <div className="space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
            <p className="text-neutral-dark">
              To democratize sustainable commerce by connecting local communities through voice-enabled technology,
              making eco-friendly shopping accessible to everyone, regardless of language or literacy.
            </p>
          </div>

          {/* Vision */}
          <div className="space-y-4">
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Our Vision</h2>
            <p className="text-neutral-dark">
              A world where every community has the tools and resources to build a circular economy, where waste becomes
              wealth, and local producers thrive while protecting our planet.
            </p>
          </div>

          {/* Values */}
          <div className="space-y-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Our Values</h2>
            <p className="text-neutral-dark">
              Sustainability, inclusivity, transparency, and community empowerment. We believe technology should serve
              people, not the other way around.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
