import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Waves, UtensilsCrossed, Sparkles, MapPin, Calendar, Users, Star, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen">
        <Image
          src="/images/hero-beach.jpg"
          alt="Siam Serenity Resort beachfront"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-background px-4 max-w-4xl">
            <p className="text-sm uppercase tracking-[0.3em] mb-4 opacity-90">Welcome to Paradise</p>
            <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-6 text-balance">
              Siam Serenity Resort
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
              Discover luxury and tranquility on the pristine shores of Thailand. 
              Your unforgettable tropical escape awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                <Link href="/booking">Book Your Stay</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-background text-background hover:bg-background hover:text-foreground px-8">
                <Link href="/rooms">Explore Rooms</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Booking Bar */}
      <section className="bg-card shadow-lg relative z-10 -mt-16 mx-4 lg:mx-auto max-w-5xl rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6">
          <div className="flex items-center gap-3 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0 md:pr-4">
            <Calendar className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Check In</p>
              <p className="font-medium text-foreground">Select Date</p>
            </div>
          </div>
          <div className="flex items-center gap-3 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0 md:pr-4">
            <Calendar className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Check Out</p>
              <p className="font-medium text-foreground">Select Date</p>
            </div>
          </div>
          <div className="flex items-center gap-3 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0 md:pr-4">
            <Users className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Guests</p>
              <p className="font-medium text-foreground">2 Adults</p>
            </div>
          </div>
          <div className="flex items-center">
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/booking">Check Availability</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">About Our Resort</p>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
                Where Luxury Meets Natural Beauty
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nestled along the stunning Andaman coastline, Siam Serenity Resort offers an 
                unparalleled escape from the ordinary. Our resort combines traditional Thai 
                hospitality with modern luxury, creating an experience that soothes the soul 
                and invigorates the senses.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From our pristine private beach to our world-class spa and dining experiences, 
                every moment at Siam Serenity is designed to create memories that last a lifetime.
              </p>
              <Button asChild variant="outline" className="group">
                <Link href="/about">
                  Discover Our Story
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image
                  src="/images/pool.jpg"
                  alt="Infinity pool overlooking the ocean"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden mt-8">
                <Image
                  src="/images/beach.jpg"
                  alt="Pristine beach at Siam Serenity"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-secondary">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Our Amenities</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-16 text-balance">
            Everything You Need for the Perfect Stay
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Waves,
                title: "Private Beach",
                description: "Exclusive access to our pristine white sand beach with crystal clear waters"
              },
              {
                icon: UtensilsCrossed,
                title: "Fine Dining",
                description: "World-class cuisine featuring fresh seafood and authentic Thai flavors"
              },
              {
                icon: Sparkles,
                title: "Luxury Spa",
                description: "Rejuvenate with traditional Thai treatments and modern wellness therapies"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-card p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <feature.icon className="h-10 w-10 text-primary mx-auto mb-6" />
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Preview */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Accommodations</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground text-balance">
              Luxurious Rooms & Suites
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: "/images/room-deluxe.jpg",
                title: "Deluxe Garden Room",
                price: "$250",
                description: "Peaceful garden views with modern amenities"
              },
              {
                image: "/images/room-oceanview.jpg",
                title: "Ocean View Suite",
                price: "$450",
                description: "Stunning sea views from your private balcony"
              },
              {
                image: "/images/room-villa.jpg",
                title: "Beachfront Villa",
                price: "$850",
                description: "Private villa with direct beach access and pool"
              }
            ].map((room, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative h-80 rounded-lg overflow-hidden mb-4">
                  <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{room.title}</h3>
                <p className="text-muted-foreground text-sm mb-2">{room.description}</p>
                <p className="text-primary font-semibold">From {room.price} / night</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/rooms">View All Rooms</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Image Gallery Strip */}
      <section className="py-16 bg-secondary">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {["/images/spa.jpg", "/images/restaurant.jpg", "/images/pool.jpg", "/images/beach.jpg"].map((src, index) => (
            <div key={index} className="relative h-64">
              <Image
                src={src}
                alt={`Resort gallery ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Guest Reviews</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-16 text-balance">
            What Our Guests Say
          </h2>
          <div className="bg-card p-10 rounded-lg shadow-sm">
            <div className="flex justify-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-accent fill-accent" />
              ))}
            </div>
            <blockquote className="font-serif text-2xl text-foreground italic mb-6 leading-relaxed">
              {`"An absolutely magical experience. The staff went above and beyond to make our honeymoon unforgettable. 
              The beach villa was stunning and the sunset views were breathtaking. We'll definitely be back!"`}
            </blockquote>
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">Sarah & James</span> - London, UK
            </p>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24 px-4 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/images/hero-beach.jpg"
                alt="Resort location on Thailand coast"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Location</p>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6 text-balance">
                Your Gateway to Paradise
              </h2>
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-foreground">123 Beach Road, Phuket</p>
                  <p className="text-muted-foreground">Thailand 83100</p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Located on the stunning west coast of Phuket, Siam Serenity Resort offers easy 
                access to local attractions while maintaining the privacy and seclusion of a 
                world-class retreat. Just 45 minutes from Phuket International Airport.
              </p>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/contact">Get Directions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-4">
        <Image
          src="/images/restaurant.jpg"
          alt="Resort dining experience"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 max-w-4xl mx-auto text-center text-background">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6 text-balance">
            Ready to Experience Paradise?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Book your stay at Siam Serenity Resort and discover the perfect blend of 
            luxury, comfort, and natural beauty.
          </p>
          <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 px-12">
            <Link href="/booking">Reserve Now</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
