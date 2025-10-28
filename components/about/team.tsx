import { Linkedin, Twitter, Mail } from "lucide-react"

const team = [
  {
    name: "Priya Sharma",
    role: "Founder & CEO",
    bio: "Sustainability advocate with 10+ years in social impact",
    image: "/team-member-1.jpg",
  },
  {
    name: "Rajesh Kumar",
    role: "CTO",
    bio: "Voice AI specialist building inclusive technology",
    image: "/team-member-2.jpg",
  },
  {
    name: "Ananya Patel",
    role: "Head of Community",
    bio: "Community organizer passionate about local empowerment",
    image: "/team-member-3.jpg",
  },
  {
    name: "Vikram Singh",
    role: "Sustainability Lead",
    bio: "Environmental scientist focused on circular economy",
    image: "/team-member-4.jpg",
  },
]

export default function Team() {
  return (
    <section className="section-padding bg-background border-t border-neutral">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
          <p className="text-lg text-neutral-dark max-w-2xl mx-auto">
            Passionate individuals dedicated to building a sustainable future through technology and community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-neutral overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
              <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
              <p className="text-sm text-neutral-dark mb-4">{member.bio}</p>
              <div className="flex justify-center gap-3">
                <button className="p-2 hover:bg-neutral rounded-lg transition-colors">
                  <Linkedin className="w-4 h-4 text-primary" />
                </button>
                <button className="p-2 hover:bg-neutral rounded-lg transition-colors">
                  <Twitter className="w-4 h-4 text-primary" />
                </button>
                <button className="p-2 hover:bg-neutral rounded-lg transition-colors">
                  <Mail className="w-4 h-4 text-primary" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
