import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Wifi, Car, Coffee, Bath, Users, Maximize, Check } from "lucide-react"

const rooms = [
  {
    id: "deluxe-garden",
    title: "Deluxe Garden Room",
    image: "/images/room-deluxe.jpg",
    price: 250,
    size: "45 sqm",
    guests: 2,
    description: "Escape to tranquility in our Deluxe Garden Room. Surrounded by lush tropical gardens, this elegant retreat offers modern comfort with natural beauty. Perfect for couples seeking a peaceful getaway.",
    features: [
      "King-size bed with premium linens",
      "Private terrace with garden view",
      "Rain shower bathroom",
      "Complimentary minibar",
      "In-room safe",
      "Air conditioning"
    ],
    amenities: [
      { icon: Wifi, label: "Free WiFi" },
      { icon: Coffee, label: "Coffee Maker" },
      { icon: Bath, label: "Luxury Bath" },
      { icon: Car, label: "Free Parking" }
    ]
  },
  {
    id: "ocean-view",
    title: "Ocean View Suite",
    image: "/images/room-oceanview.jpg",
    price: 450,
    size: "75 sqm",
    guests: 3,
    popular: true,
    description: "Wake up to breathtaking panoramic views of the Andaman Sea in our spacious Ocean View Suite. Featuring a separate living area and a generous private balcony, this suite is ideal for those who appreciate the finer things in life.",
    features: [
      "King-size bed with sea views",
      "Separate living area",
      "Large private balcony",
      "Soaking tub with ocean view",
      "Walk-in rain shower",
      "Premium entertainment system",
      "24-hour room service"
    ],
    amenities: [
      { icon: Wifi, label: "Free WiFi" },
      { icon: Coffee, label: "Espresso Machine" },
      { icon: Bath, label: "Soaking Tub" },
      { icon: Car, label: "Free Parking" }
    ]
  },
  {
    id: "beachfront-villa",
    title: "Beachfront Villa",
    image: "/images/room-villa.jpg",
    price: 850,
    size: "150 sqm",
    guests: 4,
    description: "Experience ultimate luxury in our exclusive Beachfront Villa. Step directly onto the sand from your private terrace, take a dip in your personal plunge pool, and enjoy the serenity of your own tropical paradise.",
    features: [
      "Two bedrooms with king-size beds",
      "Private plunge pool",
      "Direct beach access",
      "Outdoor shower",
      "Full kitchen",
      "Dedicated butler service",
      "Private dining area",
      "Premium sound system"
    ],
    amenities: [
      { icon: Wifi, label: "Free WiFi" },
      { icon: Coffee, label: "Full Kitchen" },
      { icon: Bath, label: "Private Pool" },
      { icon: Car, label: "Airport Transfer" }
    ]
  },
  {
    id: "family-suite",
    title: "Family Suite",
    image: "/images/pool.jpg",
    price: 550,
    size: "95 sqm",
    guests: 5,
    description: "Designed with families in mind, our spacious Family Suite offers comfortable accommodations for everyone. Featuring interconnected rooms and child-friendly amenities, create unforgettable memories together.",
    features: [
      "Master bedroom with king bed",
      "Children's room with twin beds",
      "Living area with sofa bed",
      "Two full bathrooms",
      "Kids' welcome kit",
      "Game console",
      "Mini-fridge stocked with snacks"
    ],
    amenities: [
      { icon: Wifi, label: "Free WiFi" },
      { icon: Coffee, label: "Coffee Maker" },
      { icon: Bath, label: "Two Bathrooms" },
      { icon: Car, label: "Free Parking" }
    ]
  }
]

export default function RoomsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src="/images/room-oceanview.jpg"
          alt="Luxury rooms at Siam Serenity"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-background px-4">
            <p className="text-sm uppercase tracking-[0.3em] mb-4 opacity-90">Accommodations</p>
            <h1 className="font-serif text-5xl md:text-6xl font-semibold text-balance">
              Rooms & Suites
            </h1>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-muted-foreground leading-relaxed">
            Each of our accommodations has been thoughtfully designed to provide the perfect 
            blend of comfort, style, and Thai hospitality. From garden retreats to beachfront 
            villas, find your ideal sanctuary.
          </p>
        </div>
      </section>

      {/* Room Listings */}
      <section className="py-8 px-4 pb-24 bg-background">
        <div className="max-w-7xl mx-auto space-y-16">
          {rooms.map((room, index) => (
            <div 
              key={room.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden ${
                index % 2 === 1 ? 'lg:order-2' : ''
              }`}>
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover"
                />
                {room.popular && (
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                    Most Popular
                  </Badge>
                )}
              </div>

              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
                  {room.title}
                </h2>
                
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Maximize className="h-4 w-4" />
                    {room.size}
                  </span>
                  <span className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Up to {room.guests} guests
                  </span>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {room.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3">Room Features</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {room.features.slice(0, 6).map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-4 mb-8">
                  {room.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <amenity.icon className="h-4 w-4 text-primary" />
                      {amenity.label}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div>
                    <span className="text-3xl font-semibold text-foreground">${room.price}</span>
                    <span className="text-muted-foreground"> / night</span>
                  </div>
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Link href={`/booking?room=${room.id}`}>Book This Room</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Room Comparison */}
      <section className="py-24 px-4 bg-secondary">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Compare Our Rooms
            </h2>
            <p className="text-muted-foreground">
              Find the perfect accommodation for your stay
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-card rounded-lg overflow-hidden">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="text-left p-4 font-medium">Room Type</th>
                  <th className="text-center p-4 font-medium">Size</th>
                  <th className="text-center p-4 font-medium">Guests</th>
                  <th className="text-center p-4 font-medium">Price/Night</th>
                  <th className="text-center p-4 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room.id} className="border-b border-border last:border-0">
                    <td className="p-4 font-medium text-foreground">{room.title}</td>
                    <td className="p-4 text-center text-muted-foreground">{room.size}</td>
                    <td className="p-4 text-center text-muted-foreground">{room.guests}</td>
                    <td className="p-4 text-center font-semibold text-foreground">${room.price}</td>
                    <td className="p-4 text-center">
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/booking?room=${room.id}`}>Book</Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Need Help Choosing?
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Our team is here to help you find the perfect room for your stay. 
            Contact us for personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/booking">Make a Reservation</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
