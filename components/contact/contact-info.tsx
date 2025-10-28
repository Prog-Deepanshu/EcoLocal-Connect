import { Clock, Globe, Users } from "lucide-react"

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Contact Information</h2>

        <div className="space-y-6">
          {/* Email */}
          <div className="bg-neutral rounded-xl p-6 border border-neutral-dark/10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Email</h3>
                <p className="text-neutral-dark text-sm mb-2">iamdevdeepanshu@gmail.com</p>
                <p className="text-xs text-neutral-dark">Response time: 24-48 hours</p>
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="bg-neutral rounded-xl p-6 border border-neutral-dark/10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-success" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Phone Support</h3>
                <p className="text-neutral-dark text-sm mb-2">+91 70429-14355</p>
                <p className="text-xs text-neutral-dark">Mon-Fri, 9 AM - 6 PM IST</p>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="bg-neutral rounded-xl p-6 border border-neutral-dark/10">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Business Hours</h3>
                <p className="text-neutral-dark text-sm mb-1">Monday - Friday: 9 AM - 6 PM</p>
                <p className="text-neutral-dark text-sm">Saturday - Sunday: 10 AM - 4 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
        <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
        <ul className="space-y-2 text-sm">
          <li>
            <a href="#" className="text-primary hover:text-primary-light transition-colors">
              FAQ & Help Center
            </a>
          </li>
          <li>
            <a href="#" className="text-primary hover:text-primary-light transition-colors">
              Community Guidelines
            </a>
          </li>
          <li>
            <a href="#" className="text-primary hover:text-primary-light transition-colors">
              Seller Resources
            </a>
          </li>
          <li>
            <a href="#" className="text-primary hover:text-primary-light transition-colors">
              Sustainability Report
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}
