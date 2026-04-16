"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Check, MessageSquare, Facebook, Instagram, Twitter } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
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

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px]">
        <Image
          src="/images/beach.jpg"
          alt="Contact Siam Serenity Resort"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-background px-4">
            <p className="text-sm uppercase tracking-[0.3em] mb-4 opacity-90">Get in Touch</p>
            <h1 className="font-serif text-5xl md:text-6xl font-semibold text-balance">
              Contact Us
            </h1>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MapPin,
                title: "Address",
                lines: ["123 Beach Road", "Phuket, Thailand 83100"]
              },
              {
                icon: Phone,
                title: "Phone",
                lines: ["+66 76 123 456", "+66 76 123 457"]
              },
              {
                icon: Mail,
                title: "Email",
                lines: ["info@siamserenity.com", "reservations@siamserenity.com"]
              },
              {
                icon: Clock,
                title: "Hours",
                lines: ["Reception: 24/7", "Reservations: 8AM - 8PM"]
              }
            ].map((item, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border border-border text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                {item.lines.map((line, i) => (
                  <p key={i} className="text-muted-foreground text-sm">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 px-4 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card p-8 rounded-lg">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                    <Check className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <MessageSquare className="h-6 w-6 text-primary" />
                    <h2 className="font-serif text-2xl font-semibold text-foreground">
                      Send Us a Message
                    </h2>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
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
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                          className="mt-2"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="message">Your Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="mt-2"
                        placeholder="How can we help you?"
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </>
              )}
            </div>

            {/* Map Placeholder & Location Info */}
            <div className="space-y-6">
              <div className="relative h-64 lg:h-80 rounded-lg overflow-hidden bg-muted">
                <Image
                  src="/images/hero-beach.jpg"
                  alt="Location map"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center">
                  <div className="bg-card p-4 rounded-lg shadow-lg text-center">
                    <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-foreground">Siam Serenity Resort</p>
                    <p className="text-muted-foreground text-sm">Phuket, Thailand</p>
                  </div>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                  Getting Here
                </h3>
                <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                  <p>
                    <strong className="text-foreground">From Phuket International Airport:</strong><br />
                    Siam Serenity Resort is approximately 45 minutes from the airport. 
                    We offer complimentary airport transfers for villa bookings, or 
                    private transfers can be arranged for other room types.
                  </p>
                  <p>
                    <strong className="text-foreground">By Taxi:</strong><br />
                    Metered taxis are available at the airport. Request to go to 
                    &quot;Siam Serenity Resort, Beach Road&quot; - most drivers know us!
                  </p>
                  <p>
                    <strong className="text-foreground">GPS Coordinates:</strong><br />
                    7.8804° N, 98.3923° E
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-card p-6 rounded-lg">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                  Follow Us
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Stay connected and see the latest from Siam Serenity
                </p>
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, label: "Facebook", href: "#" },
                    { icon: Instagram, label: "Instagram", href: "#" },
                    { icon: Twitter, label: "Twitter", href: "#" }
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "What are the check-in and check-out times?",
                answer: "Check-in is at 2:00 PM and check-out is at 12:00 PM (noon). Early check-in and late check-out can be arranged based on availability - please contact us in advance."
              },
              {
                question: "Do you offer airport transfers?",
                answer: "Yes! Complimentary airport transfers are included for all villa bookings. For other room types, private transfers can be arranged for an additional fee of $50 each way."
              },
              {
                question: "Is the resort family-friendly?",
                answer: "Absolutely! We welcome families with children of all ages. Our Family Suite is specially designed for families, and we offer kids' activities, a shallow pool area, and babysitting services."
              },
              {
                question: "What is your cancellation policy?",
                answer: "Free cancellation is available up to 72 hours before your arrival date. Cancellations within 72 hours of arrival will incur a charge equal to one night's stay."
              },
              {
                question: "Do you have on-site dining options?",
                answer: "Yes, we have three restaurants: Siam Kitchen (Thai cuisine), The Beachside Grill (seafood and international), and Serenity Lounge (light bites and cocktails). Room service is available 24/7."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-card p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              {"Didn't find your answer?"}
            </p>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/booking">Make a Reservation</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
