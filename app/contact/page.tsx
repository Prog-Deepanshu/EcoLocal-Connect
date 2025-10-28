"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ContactHero from "@/components/contact/hero"
import ContactForm from "@/components/contact/contact-form"
import ContactInfo from "@/components/contact/contact-info"

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ContactHero />
      <div className="section-padding bg-background">
        <div className="container-max grid md:grid-cols-3 gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
      <Footer />
    </main>
  )
}
