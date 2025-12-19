import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/ui/navbar"
import { ArrowRight, Users, Target, Lightbulb, Award, Calendar, MapPin, Mail, Phone, Linkedin, Twitter, Facebook } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text">
              About Our Company
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Transforming businesses through innovative solutions and cutting-edge technology. 
              We're on a mission to help companies thrive in the digital age.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Our Story
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                Meet the Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <Badge className="w-fit bg-white/10 text-white border-white/20">Our Story</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-white">From Vision to Reality</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Founded in 2020, our company began with a simple vision: to bridge the gap between 
                  traditional business processes and modern technological solutions. What started as a 
                  small team of passionate innovators has grown into a trusted partner for businesses 
                  worldwide.
                </p>
                <p>
                  Over the years, we've helped over 500 companies transform their operations, increase 
                  efficiency, and unlock new growth opportunities through our innovative solutions and 
                  dedicated approach to problem-solving.
                </p>
                <p>
                  Today, we continue to push boundaries, explore new technologies, and deliver exceptional 
                  results that exceed our clients' expectations.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">500+</div>
                  <p className="text-gray-400">Clients Served</p>
                </CardContent>
              </Card>
              <Card className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">4+</div>
                  <p className="text-gray-400">Years in Business</p>
                </CardContent>
              </Card>
              <Card className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">50+</div>
                  <p className="text-gray-400">Team Members</p>
                </CardContent>
              </Card>
              <Card className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">25+</div>
                  <p className="text-gray-400">Industry Awards</p>
                </CardContent>
              </Card>
              <Card className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">98%</div>
                  <p className="text-gray-400">Client Satisfaction</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our Foundation</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-8 text-center space-y-6">
                <div className="h-16 w-16 bg-blue-900/40 rounded-full flex items-center justify-center mx-auto">
                  <Target className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed">
                  To empower businesses with innovative technology solutions that drive growth, 
                  efficiency, and sustainable success in an ever-evolving digital landscape.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-8 text-center space-y-6">
                <div className="h-16 w-16 bg-purple-900/40 rounded-full flex items-center justify-center mx-auto">
                  <Lightbulb className="h-8 w-8 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                <p className="text-gray-300 leading-relaxed">
                  To be the global leader in transformative business solutions, 
                  setting new standards for innovation and excellence in the industry.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-8 text-center space-y-6">
                <div className="h-16 w-16 bg-green-900/40 rounded-full flex items-center justify-center mx-auto">
                  <Users className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">Our Values</h3>
                <p className="text-gray-300 leading-relaxed">
                  Innovation, integrity, and client success form the core of our organization. 
                  We believe in transparent partnerships and delivering measurable results.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Core Values</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The principles that define our culture and drive our success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Innovation",
                description: "Constantly pushing boundaries and exploring new possibilities",
                icon: Lightbulb
              },
              {
                title: "Excellence",
                description: "Delivering the highest quality in everything we do",
                icon: Award
              },
              {
                title: "Integrity",
                description: "Building trust through transparency and ethical practices",
                icon: Users
              },
              {
                title: "Collaboration",
                description: "Working together to achieve extraordinary results",
                icon: Target
              }
            ].map((value, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center mx-auto">
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{value.title}</h3>
                  <p className="text-gray-400 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Leadership Team</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Meet the people driving our vision forward
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "John Smith",
                role: "CEO & Founder",
                bio: "Visionary leader with 15+ years of experience in technology and business transformation.",
                image: "/team/ceo.jpg"
              },
              {
                name: "Sarah Johnson",
                role: "CTO",
                bio: "Technical expert passionate about innovation and scalable solutions.",
                image: "/team/cto.jpg"
              },
              {
                name: "Michael Chen",
                role: "Head of Operations",
                bio: "Operational excellence specialist focused on client success and team growth.",
                image: "/team/operations.jpg"
              }
            ].map((member, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="h-24 w-24 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full mx-auto flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{member.name}</h3>
                  <p className="text-blue-400">{member.role}</p>
                  <p className="text-gray-400 text-sm">{member.bio}</p>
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
              Ready to Join Our Journey?
            </h2>
            <p className="text-xl text-gray-300">
              Whether you're looking to partner with us or join our team, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Partner With Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                View Open Positions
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
