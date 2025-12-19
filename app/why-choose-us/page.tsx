import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/ui/navbar"
import { ArrowRight, CheckCircle, Award, Clock, Users, Shield, Zap, TrendingUp, Star, Target, Lightbulb, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react"

export default function WhyChooseUsPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge className="w-fit bg-white/10 text-white border-white/20">Why Choose Us</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text">
              The Competitive Edge Your Business Needs
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Discover what sets us apart and why businesses trust us to deliver exceptional results 
              that drive growth and transformation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Start Your Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                Compare Solutions
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">What Makes Us Different</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Our unique approach delivers superior results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Custom-Tailored Solutions",
                description: "We don't believe in one-size-fits-all. Every solution is specifically designed for your unique business needs and goals.",
                benefit: "Maximum relevance and impact"
              },
              {
                icon: Users,
                title: "Dedicated Expert Team",
                description: "Work with a team of seasoned professionals who are committed to your success and available when you need them.",
                benefit: "Personalized attention and support"
              },
              {
                icon: Zap,
                title: "Rapid Implementation",
                description: "Our streamlined processes and agile methodology ensure quick deployment without compromising quality.",
                benefit: "Faster time to value"
              },
              {
                icon: Shield,
                title: "Proven Methodology",
                description: "Battle-tested frameworks and processes refined over hundreds of successful implementations across industries.",
                benefit: "Reduced risk and higher success rate"
              },
              {
                icon: TrendingUp,
                title: "Results-Driven Approach",
                description: "We focus on measurable outcomes and ROI, not just deliverables. Your success is our primary metric.",
                benefit: "Guaranteed business impact"
              },
              {
                icon: Clock,
                title: "Continuous Support",
                description: "Our relationship doesn't end at deployment. We provide ongoing optimization and support to ensure long-term success.",
                benefit: "Sustained performance and growth"
              }
            ].map((item, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 space-y-4">
                  <div className="h-12 w-12 bg-blue-900/40 rounded-full flex items-center justify-center">
                    <item.icon className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-300 text-sm mb-3">{item.description}</p>
                    <div className="flex items-center gap-2 text-green-400 text-sm">
                      <CheckCircle className="h-4 w-4" />
                      <span>{item.benefit}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Comparison */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">How We Compare</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              See why businesses choose us over traditional solutions
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-4 text-white font-semibold">Feature</th>
                  <th className="text-center p-4 text-blue-400 font-semibold">Our Solution</th>
                  <th className="text-center p-4 text-gray-400">Traditional Agencies</th>
                  <th className="text-center p-4 text-gray-400">In-House Teams</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    feature: "Customization Level",
                    us: "100% Tailored",
                    traditional: "Template-based",
                    inhouse: "Limited by resources"
                  },
                  {
                    feature: "Implementation Speed",
                    us: "2-4 weeks",
                    traditional: "3-6 months",
                    inhouse: "6-12 months"
                  },
                  {
                    feature: "Expert Access",
                    us: "Multi-disciplinary team",
                    traditional: "Limited specialists",
                    inhouse: "Internal knowledge only"
                  },
                  {
                    feature: "Cost Efficiency",
                    us: "Fixed pricing, no surprises",
                    traditional: "Hourly billing",
                    inhouse: "High overhead costs"
                  },
                  {
                    feature: "Risk Management",
                    us: "Proactive mitigation",
                    traditional: "Reactive approach",
                    inhouse: "Learning curve delays"
                  },
                  {
                    feature: "Scalability",
                    us: "Elastic resources",
                    traditional: "Fixed capacity",
                    inhouse: "Hiring constraints"
                  },
                  {
                    feature: "Technology Stack",
                    us: "Latest & proven",
                    traditional: "Legacy systems",
                    inhouse: "Limited expertise"
                  },
                  {
                    feature: "Support Quality",
                    us: "24/7 dedicated",
                    traditional: "Business hours",
                    inhouse: "Internal dependencies"
                  }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-white/5">
                    <td className="p-4 text-gray-300">{row.feature}</td>
                    <td className="p-4 text-center text-green-400 font-medium">{row.us}</td>
                    <td className="p-4 text-center text-gray-400">{row.traditional}</td>
                    <td className="p-4 text-center text-gray-400">{row.inhouse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Proven Track Record</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Numbers that speak for themselves
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                value: "98%",
                label: "Client Satisfaction",
                description: "Consistently exceeding expectations",
                icon: Star
              },
              {
                value: "85%",
                label: "Average ROI",
                description: "Typical return on investment",
                icon: TrendingUp
              },
              {
                value: "60%",
                label: "Faster Delivery",
                description: "Compared to traditional methods",
                icon: Zap
              },
              {
                value: "150+",
                label: "Projects Completed",
                description: "Across diverse industries",
                icon: Award
              }
            ].map((metric, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10 text-center">
                <CardContent className="p-6 space-y-4">
                  <div className="h-12 w-12 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                    <metric.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white">{metric.value}</div>
                  <div className="text-lg font-semibold text-blue-400">{metric.label}</div>
                  <p className="text-gray-400 text-sm">{metric.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Success Stories */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Success Stories</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Real results from real clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                company: "TechStart Solutions",
                industry: "Technology",
                challenge: "Struggling with scaling operations and maintaining quality",
                solution: "Implemented comprehensive automation and optimization systems",
                results: "300% growth in 12 months, 50% cost reduction",
                quote: "They transformed our entire business model. We couldn't have achieved this growth without their expertise."
              },
              {
                company: "Global Retail Corp",
                industry: "Retail",
                challenge: "Outdated systems affecting customer experience",
                solution: "Complete digital transformation with modern platforms",
                results: "180% increase in online sales, 95% customer satisfaction",
                quote: "The results exceeded our expectations. Our customers love the new experience, and our team is more efficient than ever."
              },
              {
                company: "FinancePlus Bank",
                industry: "Banking",
                challenge: "Legacy systems preventing innovation",
                solution: "Modern core banking system with advanced features",
                results: "200% digital adoption, 40% operational efficiency",
                quote: "They understood our complex requirements and delivered a solution that positions us for the future."
              }
            ].map((story, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">{story.company}</h3>
                    <p className="text-blue-400 text-sm">{story.industry}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">Challenge</h4>
                      <p className="text-gray-400 text-sm">{story.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">Solution</h4>
                      <p className="text-gray-400 text-sm">{story.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">Results</h4>
                      <p className="text-green-400 text-sm font-medium">{story.results}</p>
                    </div>
                  </div>

                  <div className="p-3 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-lg border border-white/10">
                    <p className="text-gray-300 text-sm italic">"{story.quote}"</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Advantage */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our Process Advantage</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              A methodology designed for success
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">What Makes Our Process Special</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "Discovery-First Approach",
                    description: "We invest time to understand your business deeply before proposing solutions."
                  },
                  {
                    title: "Agile & Iterative",
                    description: "Flexible methodology that adapts to your needs and delivers value quickly."
                  },
                  {
                    title: "Collaborative Partnership",
                    description: "We work alongside your team, sharing knowledge and building capabilities."
                  },
                  {
                    title: "Data-Driven Decisions",
                    description: "Every recommendation is backed by data and aligned with your business goals."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="h-6 w-6 bg-blue-400 rounded-full flex-shrink-0 mt-1"></div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Quality Assurance</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Code Review Standards",
                  "Performance Testing",
                  "Security Audits",
                  "User Acceptance Testing",
                  "Documentation",
                  "Training & Handover",
                  "Post-Launch Support",
                  "Continuous Monitoring"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 bg-white/5 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Advantage */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Technology Excellence</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Cutting-edge tools and proven technologies
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-6 text-center space-y-4">
                <Lightbulb className="h-8 w-8 text-yellow-400 mx-auto" />
                <h3 className="text-xl font-semibold text-white">Innovation Focus</h3>
                <p className="text-gray-300 text-sm">
                  We stay ahead of technology trends and bring cutting-edge solutions to your business.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-6 text-center space-y-4">
                <Shield className="h-8 w-8 text-green-400 mx-auto" />
                <h3 className="text-xl font-semibold text-white">Security First</h3>
                <p className="text-gray-300 text-sm">
                  Enterprise-grade security and compliance built into every solution we deliver.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-6 text-center space-y-4">
                <Zap className="h-8 w-8 text-blue-400 mx-auto" />
                <h3 className="text-xl font-semibold text-white">Performance Optimized</h3>
                <p className="text-gray-300 text-sm">
                  Solutions designed for speed, scalability, and exceptional user experience.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to Experience the Difference?
            </h2>
            <p className="text-xl text-gray-300">
              Join hundreds of businesses that have transformed their operations with our help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                Schedule a Demo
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
