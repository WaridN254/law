import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/ui/navbar"
import { ArrowRight, Mail, Phone, MapPin, Clock, Send, MessageSquare, Users, Globe, Linkedin, Twitter, Facebook } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge className="w-fit bg-white/10 text-white border-white/20">Get in Touch</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text">
              Let's Start a Conversation
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Ready to transform your business? Our team is here to help you explore possibilities 
              and find the right solutions for your unique needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                Call Us Directly
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-8 text-center space-y-6">
                <div className="h-16 w-16 bg-blue-900/40 rounded-full flex items-center justify-center mx-auto">
                  <Mail className="h-8 w-8 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Email Us</h3>
                  <p className="text-gray-300 mb-4">
                    Send us a detailed message and we'll respond within 24 hours.
                  </p>
                  <div className="space-y-2">
                    <a href="mailto:hello@company.com" className="text-blue-400 hover:text-blue-300 block">
                      hello@company.com
                    </a>
                    <a href="mailto:support@company.com" className="text-gray-400 hover:text-white block">
                      support@company.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-8 text-center space-y-6">
                <div className="h-16 w-16 bg-green-900/40 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="h-8 w-8 text-green-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Call Us</h3>
                  <p className="text-gray-300 mb-4">
                    Speak directly with our team during business hours.
                  </p>
                  <div className="space-y-2">
                    <a href="tel:+15551234567" className="text-blue-400 hover:text-blue-300 block">
                      (555) 123-4567
                    </a>
                    <div className="text-gray-400 text-sm">
                      Mon-Fri: 9AM-6PM EST
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-8 text-center space-y-6">
                <div className="h-16 w-16 bg-purple-900/40 rounded-full flex items-center justify-center mx-auto">
                  <MapPin className="h-8 w-8 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Visit Us</h3>
                  <p className="text-gray-300 mb-4">
                    Stop by our office for a face-to-face meeting.
                  </p>
                  <div className="space-y-2">
                    <div className="text-gray-300">
                      123 Business Avenue<br />
                      Suite 456<br />
                      Tech City, TC 12345
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white">Send Us a Message</h2>
              <p className="text-xl text-gray-300">
                Tell us about your project and we'll get back to you with a personalized response.
              </p>
            </div>

            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white mb-2">First Name *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-white mb-2">Last Name *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-white mb-2">Phone Number</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white mb-2">Company Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                      placeholder="Acme Corporation"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2">Service Interest</label>
                    <select className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-400">
                      <option value="">Select a service</option>
                      <option value="consulting">Strategic Consulting</option>
                      <option value="transformation">Digital Transformation</option>
                      <option value="integration">Technology Integration</option>
                      <option value="analytics">Data Analytics</option>
                      <option value="experience">Customer Experience</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white mb-2">Project Budget</label>
                    <select className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-400">
                      <option value="">Select budget range</option>
                      <option value="10k-25k">$10,000 - $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k+">$100,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white mb-2">Tell us about your project *</label>
                    <textarea
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 resize-none"
                      placeholder="Describe your project goals, challenges, and what you hope to achieve..."
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="newsletter"
                      className="w-4 h-4 bg-black/60 border border-white/10 rounded"
                    />
                    <label htmlFor="newsletter" className="text-gray-300 text-sm">
                      I'd like to receive updates and insights from your team
                    </label>
                  </div>

                  <Button size="lg" className="w-full bg-white text-black hover:bg-gray-100">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our Offices</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Visit us at one of our global locations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                city: "New York",
                address: "123 Business Avenue\nSuite 456\nNew York, NY 10001",
                phone: "(555) 123-4567",
                email: "nyc@company.com",
                hours: "Mon-Fri: 9AM-6PM EST"
              },
              {
                city: "San Francisco",
                address: "456 Tech Boulevard\nSuite 789\nSan Francisco, CA 94105",
                phone: "(555) 234-5678",
                email: "sf@company.com",
                hours: "Mon-Fri: 9AM-6PM PST"
              },
              {
                city: "London",
                address: "789 Innovation Street\nFloor 3\nLondon, UK EC1A 1BB",
                phone: "+44 20 7123 4567",
                email: "london@company.com",
                hours: "Mon-Fri: 9AM-6PM GMT"
              }
            ].map((office, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-blue-400" />
                    <h3 className="text-xl font-semibold text-white">{office.city}</h3>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    <div className="whitespace-pre-line text-gray-300">
                      {office.address}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <a href={`tel:${office.phone}`} className="text-blue-400 hover:text-blue-300">
                          {office.phone}
                        </a>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <a href={`mailto:${office.email}`} className="text-blue-400 hover:text-blue-300">
                          {office.email}
                        </a>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-400">{office.hours}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Response Times */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">When to Expect a Response</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              We're committed to timely communication
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                method: "Email",
                time: "Within 24 hours",
                description: "Detailed responses to project inquiries and general questions",
                icon: Mail
              },
              {
                method: "Phone",
                time: "During business hours",
                description: "Immediate assistance for urgent matters and consultations",
                icon: Phone
              },
              {
                method: "Contact Form",
                time: "Within 24-48 hours",
                description: "Comprehensive project proposals and partnership discussions",
                icon: MessageSquare
              }
            ].map((item, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center mx-auto">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{item.method}</h3>
                  <div className="text-2xl font-bold text-blue-400">{item.time}</div>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Connect With Us</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Follow us for updates, insights, and industry news
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "LinkedIn",
                handle: "@company",
                description: "Professional updates and company news",
                followers: "25K+ followers"
              },
              {
                name: "Twitter",
                handle: "@company",
                description: "Real-time updates and industry insights",
                followers: "15K+ followers"
              },
              {
                name: "Facebook",
                handle: "/company",
                description: "Community discussions and company culture",
                followers: "10K+ followers"
              },
              {
                name: "Instagram",
                handle: "@company",
                description: "Behind the scenes and team highlights",
                followers: "8K+ followers"
              }
            ].map((social, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10 hover:border-blue-400 transition-colors cursor-pointer group">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-blue-900/40 transition-colors">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{social.name}</h3>
                  <p className="text-gray-400 text-sm">{social.handle}</p>
                  <p className="text-gray-400 text-xs">{social.description}</p>
                  <div className="text-blue-400 text-sm font-medium">{social.followers}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Quick answers to common questions
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "How quickly can you start our project?",
                answer: "Project start times vary based on current workload and project complexity. Typically, we can begin within 2-4 weeks after contract signing and initial discovery."
              },
              {
                question: "What industries do you specialize in?",
                answer: "We work across diverse industries including technology, finance, healthcare, retail, manufacturing, and more. Our expertise is in business transformation rather than industry-specific solutions."
              },
              {
                question: "Do you provide ongoing support after project completion?",
                answer: "Yes, we offer various support packages including maintenance, optimization, and strategic guidance to ensure continued success and growth."
              },
              {
                question: "How do you determine project pricing?",
                answer: "Pricing is based on project scope, complexity, timeline, and required resources. We provide detailed quotes after initial consultation and discovery phase."
              }
            ].map((faq, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                    <p className="text-gray-300">{faq.answer}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-300">
              Take the first step towards digital excellence and business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Schedule Your Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                Download Our Brochure
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative py-20 bg-black border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-black/90" />

        <div className="relative z-10 container mx-auto px-4">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">AI Agency</h3>
                <p className="text-gray-300 leading-relaxed">
                  Transforming businesses through intelligent automation and cutting-edge AI integration solutions.
                </p>
              </div>

              <div className="flex space-x-4">
                <a
                  href="#"
                  className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white">Services</h4>
              <ul className="space-y-3">
                {[
                  "AI Chatbots & Virtual Assistants",
                  "Workflow Automation",
                  "AI Integration Services",
                  "Smart Analytics & Insights",
                  "Custom AI Development",
                ].map((service) => (
                  <li key={service}>
                    <a
                      href="/services"
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                    >
                      <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white">Company</h4>
              <ul className="space-y-3">
                {[
                  { name: "About Us", href: "/about" },
                  { name: "Portfolio", href: "/portfolio" },
                  { name: "Blog", href: "/blog" },
                  { name: "Careers", href: "#" },
                  { name: "Contact", href: "/contact" },
                ].map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group"
                    >
                      <ArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-white">Get in Touch</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
                    <Mail className="h-4 w-4" />
                  </div>
                  <a href="mailto:hello@aiagency.com" className="hover:text-white transition-colors duration-300">
                    hello@aiagency.com
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
                    <Phone className="h-4 w-4" />
                  </div>
                  <a href="tel:+15551234567" className="hover:text-white transition-colors duration-300">
                    (555) 123-4567
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-gray-300">
                  <div className="p-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span>123 AI Street, Tech City</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/10 mt-16 pt-8">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              <p className="text-gray-400 text-center lg:text-left">© 2024 AI Agency. All rights reserved.</p>

              <div className="flex flex-wrap justify-center lg:justify-end space-x-8">
                <a href="/privacy" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                  Privacy Policy
                </a>
                <a href="/terms" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
