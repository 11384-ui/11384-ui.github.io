"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Users, CreditCard, Check, Shield, Phone, Mail } from "lucide-react"

const rooms = [
  { id: "deluxe-garden", name: "Deluxe Garden Room", price: 250 },
  { id: "ocean-view", name: "Ocean View Suite", price: 450 },
  { id: "beachfront-villa", name: "Beachfront Villa", price: 850 },
  { id: "family-suite", name: "Family Suite", price: 550 },
]

export default function BookingPage() {
  const searchParams = useSearchParams()
  const preselectedRoom = searchParams.get("room") || ""
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    roomType: preselectedRoom,
    guests: "2",
    specialRequests: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const selectedRoom = rooms.find(r => r.id === formData.roomType)

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-32 pb-24 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-8">
              <Check className="h-10 w-10 text-primary" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Reservation Received!
            </h1>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Thank you for choosing Siam Serenity Resort. We&apos;ve received your booking request 
              and will confirm your reservation within 24 hours via email.
            </p>
            <div className="bg-card p-6 rounded-lg text-left mb-8">
              <h2 className="font-semibold text-foreground mb-4">Booking Summary</h2>
              <div className="space-y-2 text-sm">
                <p><span className="text-muted-foreground">Name:</span> <span className="text-foreground">{formData.firstName} {formData.lastName}</span></p>
                <p><span className="text-muted-foreground">Email:</span> <span className="text-foreground">{formData.email}</span></p>
                <p><span className="text-muted-foreground">Check-in:</span> <span className="text-foreground">{formData.checkIn}</span></p>
                <p><span className="text-muted-foreground">Check-out:</span> <span className="text-foreground">{formData.checkOut}</span></p>
                <p><span className="text-muted-foreground">Room:</span> <span className="text-foreground">{selectedRoom?.name}</span></p>
                <p><span className="text-muted-foreground">Guests:</span> <span className="text-foreground">{formData.guests}</span></p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/">Return Home</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px]">
        <Image
          src="/images/room-villa.jpg"
          alt="Book your stay at Siam Serenity"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-background px-4">
            <p className="text-sm uppercase tracking-[0.3em] mb-4 opacity-90">Reservations</p>
            <h1 className="font-serif text-5xl md:text-6xl font-semibold text-balance">
              Book Your Stay
            </h1>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 flex items-center gap-3">
                    <Users className="h-6 w-6 text-primary" />
                    Personal Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>

                {/* Stay Details */}
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 flex items-center gap-3">
                    <Calendar className="h-6 w-6 text-primary" />
                    Stay Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="checkIn">Check-in Date *</Label>
                      <Input
                        id="checkIn"
                        name="checkIn"
                        type="date"
                        value={formData.checkIn}
                        onChange={handleInputChange}
                        required
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="checkOut">Check-out Date *</Label>
                      <Input
                        id="checkOut"
                        name="checkOut"
                        type="date"
                        value={formData.checkOut}
                        onChange={handleInputChange}
                        required
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label>Room Type *</Label>
                      <Select 
                        value={formData.roomType} 
                        onValueChange={(value) => handleSelectChange("roomType", value)}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select a room" />
                        </SelectTrigger>
                        <SelectContent>
                          {rooms.map((room) => (
                            <SelectItem key={room.id} value={room.id}>
                              {room.name} - ${room.price}/night
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Number of Guests *</Label>
                      <Select 
                        value={formData.guests} 
                        onValueChange={(value) => handleSelectChange("guests", value)}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num} {num === 1 ? "Guest" : "Guests"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                    Special Requests
                  </h2>
                  <Textarea
                    id="specialRequests"
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    placeholder="Any special requests or requirements? (e.g., dietary restrictions, celebration, accessibility needs)"
                    rows={4}
                  />
                </div>

                {/* Submit */}
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing..." : "Complete Reservation"}
                </Button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Booking Summary */}
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Booking Summary
                </h3>
                {selectedRoom ? (
                  <div className="space-y-4">
                    <div className="relative h-40 rounded-lg overflow-hidden">
                      <Image
                        src={`/images/room-${formData.roomType === "ocean-view" ? "oceanview" : formData.roomType === "beachfront-villa" ? "villa" : formData.roomType === "deluxe-garden" ? "deluxe" : "oceanview"}.jpg`}
                        alt={selectedRoom.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{selectedRoom.name}</p>
                      <p className="text-primary font-semibold text-lg">${selectedRoom.price} / night</p>
                    </div>
                    {formData.checkIn && formData.checkOut && (
                      <div className="pt-4 border-t border-border">
                        <p className="text-sm text-muted-foreground">
                          {formData.checkIn} to {formData.checkOut}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formData.guests} guest(s)
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">
                    Select a room to see your booking summary
                  </p>
                )}
              </div>

              {/* Trust Badges */}
              <div className="bg-secondary p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-4">Why Book Direct?</h3>
                <ul className="space-y-3">
                  {[
                    { icon: Check, text: "Best Rate Guarantee" },
                    { icon: Shield, text: "Free Cancellation" },
                    { icon: CreditCard, text: "Secure Payment" },
                    { icon: Check, text: "Instant Confirmation" }
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <item.icon className="h-4 w-4 text-primary" />
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Need Help?</h3>
                <div className="space-y-3 text-sm">
                  <a 
                    href="tel:+6676123456" 
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Phone className="h-4 w-4 text-primary" />
                    +66 76 123 456
                  </a>
                  <a 
                    href="mailto:reservations@siamserenity.com" 
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="h-4 w-4 text-primary" />
                    reservations@siamserenity.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-16 px-4 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-2xl font-semibold text-foreground mb-8 text-center">
            Booking Policies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Check-in & Check-out",
                content: "Check-in: 2:00 PM | Check-out: 12:00 PM. Early check-in and late check-out available upon request."
              },
              {
                title: "Cancellation Policy",
                content: "Free cancellation up to 72 hours before arrival. Cancellations within 72 hours incur a one-night charge."
              },
              {
                title: "Payment",
                content: "A 50% deposit is required to confirm your reservation. The remaining balance is due upon check-in."
              }
            ].map((policy, index) => (
              <div key={index} className="bg-card p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">{policy.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{policy.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
