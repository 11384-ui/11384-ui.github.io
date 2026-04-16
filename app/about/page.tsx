import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Heart, Leaf, Award, Clock, Users, Sparkles } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Warm Hospitality",
    description: "Thai hospitality runs through everything we do. Our team treats every guest like family, ensuring your comfort and happiness from arrival to departure."
  },
  {
    icon: Leaf,
    title: "Sustainable Luxury",
    description: "We believe luxury and sustainability go hand in hand. From solar power to locally sourced ingredients, we're committed to protecting our beautiful environment."
  },
  {
    icon: Award,
    title: "Uncompromising Quality",
    description: "Every detail matters. From our 600-thread-count linens to our handcrafted toiletries, we curate only the finest for our guests."
  }
]

const milestones = [
  { year: "2005", event: "Siam Serenity Resort opens its doors with 20 rooms" },
  { year: "2010", event: "Expansion adds beachfront villas and luxury spa" },
  { year: "2015", event: "Awarded 'Best Beach Resort in Thailand'" },
  { year: "2018", event: "Achieves Green Globe certification for sustainability" },
  { year: "2022", event: "Complete renovation with enhanced amenities" },
  { year: "2024", event: "Named Top 10 Southeast Asian Resort by Travel + Leisure" }
]

const team = [
  {
    name: "Somchai Prasert",
    role: "General Manager",
    description: "With over 25 years in luxury hospitality, Somchai brings passion and expertise to every guest experience."
  },
  {
    name: "Dr. Nanthida Vorakul",
    role: "Spa Director",
    description: "A certified wellness expert, Nanthida curates holistic treatments blending traditional Thai and modern techniques."
  },
  {
    name: "Chef Prasit Jaidee",
    role: "Executive Chef",
    description: "Award-winning chef Prasit creates culinary masterpieces featuring fresh seafood and authentic Thai flavors."
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src="/images/pool.jpg"
          alt="Siam Serenity Resort pool"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-background px-4">
            <p className="text-sm uppercase tracking-[0.3em] mb-4 opacity-90">Our Story</p>
            <h1 className="font-serif text-5xl md:text-6xl font-semibold text-balance">
              About Siam Serenity
            </h1>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Our Beginning</p>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
                A Vision of Paradise
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Siam Serenity Resort was born from a simple dream: to create a sanctuary where 
                travelers could experience the authentic beauty of Thailand while enjoying 
                world-class luxury and comfort.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Founded in 2005 by the Prasert family, our resort began as a modest collection 
                of 20 rooms on one of Phuket&apos;s most pristine beaches. What set us apart from 
                the beginning was our commitment to genuine Thai hospitality—treating every 
                guest not as a customer, but as family.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, Siam Serenity has grown into a renowned destination, yet we&apos;ve never 
                lost sight of our founding values. Every sunrise over our beach reminds us 
                why we do what we do: to share the magic of Thailand with the world.
              </p>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/beach.jpg"
                alt="Siam Serenity beach"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 px-4 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">What We Stand For</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground text-balance">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-card p-8 rounded-lg text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Our Journey</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground text-balance">
              Milestones & Achievements
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-12 md:pl-0`}>
                    <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded mb-2">
                      {milestone.year}
                    </span>
                    <p className="text-foreground">{milestone.event}</p>
                  </div>
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full md:-translate-x-1/2" />
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-24 px-4 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "19+", label: "Years of Excellence" },
              { number: "50,000+", label: "Happy Guests" },
              { number: "120+", label: "Dedicated Staff" },
              { number: "4.9", label: "Average Rating" }
            ].map((stat, index) => (
              <div key={index}>
                <p className="font-serif text-4xl md:text-5xl font-bold mb-2">{stat.number}</p>
                <p className="text-primary-foreground/80 text-sm uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">The People Behind the Magic</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground text-balance">
              Meet Our Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 bg-muted">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="h-20 w-20 text-muted-foreground/30" />
                  </div>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-primary text-sm mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Overview */}
      <section className="py-24 px-4 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-48 rounded-lg overflow-hidden">
                <Image src="/images/spa.jpg" alt="Resort spa" fill className="object-cover" />
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden mt-8">
                <Image src="/images/restaurant.jpg" alt="Resort restaurant" fill className="object-cover" />
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden">
                <Image src="/images/pool.jpg" alt="Resort pool" fill className="object-cover" />
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden mt-8">
                <Image src="/images/beach.jpg" alt="Resort beach" fill className="object-cover" />
              </div>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">What Awaits You</p>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
                World-Class Amenities
              </h2>
              <ul className="space-y-4">
                {[
                  { icon: Sparkles, text: "Award-winning Serenity Spa with traditional Thai treatments" },
                  { icon: Clock, text: "24-hour fitness center with ocean views" },
                  { icon: Users, text: "Three restaurants featuring Thai, international, and seafood cuisine" },
                  { icon: Award, text: "Infinity pool overlooking the Andaman Sea" },
                  { icon: Heart, text: "Private beach access with complimentary water sports" },
                  { icon: Leaf, text: "Tropical gardens and yoga pavilion" }
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <item.icon className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span className="text-muted-foreground">{item.text}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/rooms">Explore Our Rooms</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-4">
        <Image
          src="/images/hero-beach.jpg"
          alt="Siam Serenity Resort"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center text-background">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6 text-balance">
            Experience the Siam Serenity Difference
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Join the thousands of guests who have discovered their own piece of paradise. 
            Your unforgettable journey begins here.
          </p>
          <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 px-12">
            <Link href="/booking">Book Your Stay</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
