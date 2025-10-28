import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactHero() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/10 to-accent/10 border-b border-neutral">
      <div className="container-max">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Get in Touch</h1>
          <p className="text-lg text-neutral-dark mb-8">
            Have questions about EcoLocal? Want to partner with us? We'd love to hear from you. Reach out and let's
            build a sustainable future together.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 bg-background rounded-lg p-4 border border-neutral">
              <Mail className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-dark">Email</p>
                <p className="font-semibold text-foreground">ecolocal@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background rounded-lg p-4 border border-neutral">
              <Phone className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-dark">Phone</p>
                <p className="font-semibold text-foreground">+91 70429-14355</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background rounded-lg p-4 border border-neutral">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="text-xs text-neutral-dark">Location</p>
                <p className="font-semibold text-foreground">Global Communities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
