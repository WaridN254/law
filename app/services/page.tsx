import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/ui/navbar"
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"
import { ArrowRight, Cog, Users, BarChart3, Shield, Zap, Globe, Brain, MessageSquare, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge className="w-fit bg-white/10 text-white border-white/20">Our Services</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text">
              Comprehensive Solutions for Your Business
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              We offer a full suite of services designed to transform your business operations, 
              drive growth, and give you the competitive edge you need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">What We Offer</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Tailored solutions to meet your unique business needs
            </p>
          </div>

          <BentoGrid className="lg:grid-rows-3">
            <BentoCard
              name="Strategic Consulting"
              className="lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3"
              background={<div className="absolute inset-0 bg-black/80 backdrop-blur-sm border border-white/10" />}
              Icon={Brain}
              description="Comprehensive business strategy development and implementation planning to drive sustainable growth and competitive advantage."
              href="#strategic-consulting"
              cta="Learn more"
            />
            <BentoCard
              name="Digital Transformation"
              className="lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3"
              background={<div className="absolute inset-0 bg-black/80 backdrop-blur-sm border border-white/10" />}
              Icon={Zap}
              description="Complete digital overhaul of your business processes, systems, and customer experiences for maximum efficiency."
              href="#digital-transformation"
              cta="Learn more"
            />
            <BentoCard
              name="Technology Integration"
              className="lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4"
              background={<div className="absolute inset-0 bg-black/80 backdrop-blur-sm border border-white/10" />}
              Icon={Cog}
              description="Seamless integration of cutting-edge technologies into your existing infrastructure with minimal disruption."
              href="#technology-integration"
              cta="Learn more"
            />
            <BentoCard
              name="Data Analytics"
              className="lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2"
              background={<div className="absolute inset-0 bg-black/80 backdrop-blur-sm border border-white/10" />}
              Icon={BarChart3}
              description="Advanced analytics and business intelligence to unlock insights and drive data-informed decision making."
              href="#data-analytics"
              cta="Learn more"
            />
            <BentoCard
              name="Customer Experience"
              className="lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4"
              background={<div className="absolute inset-0 bg-black/80 backdrop-blur-sm border border-white/10" />}
              Icon={Users}
              description="End-to-end customer experience design and optimization to increase satisfaction and loyalty."
              href="#customer-experience"
              cta="Learn more"
            />
          </BentoGrid>
        </div>
      </section>

      {/* Strategic Consulting Section */}
      <section id="strategic-consulting" className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <Badge className="w-fit bg-blue-900/40 text-blue-300 border-blue-700/50">Strategic Consulting</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Strategic Business Consulting</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Our strategic consulting services help you navigate complex business challenges and 
                  identify growth opportunities. We work closely with your leadership team to develop 
                  actionable strategies that deliver measurable results.
                </p>
                <p>
                  From market analysis to competitive positioning, we provide the insights and 
                  frameworks needed to make informed decisions and drive sustainable growth.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  "Business Strategy Development",
                  "Market Analysis & Research",
                  "Competitive Intelligence",
                  "Growth Planning",
                  "Risk Assessment"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-blue-400 rounded-full"></div>
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-blue-900/40 rounded-full flex items-center justify-center">
                      <Brain className="h-6 w-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">Strategic Planning</h3>
                      <p className="text-gray-400">Comprehensive roadmap development</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-purple-900/40 rounded-full flex items-center justify-center">
                      <BarChart3 className="h-6 w-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">Market Analysis</h3>
                      <p className="text-gray-400">Data-driven insights and trends</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-green-900/40 rounded-full flex items-center justify-center">
                      <Shield className="h-6 w-6 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">Risk Management</h3>
                      <p className="text-gray-400">Proactive risk identification and mitigation</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Digital Transformation Section */}
      <section id="digital-transformation" className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Card className="bg-black/80 backdrop-blur-sm border-white/10">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-orange-900/40 rounded-full flex items-center justify-center">
                      <Zap className="h-6 w-6 text-orange-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">Process Automation</h3>
                      <p className="text-gray-400">Streamline workflows and reduce manual tasks</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-blue-900/40 rounded-full flex items-center justify-center">
                      <Globe className="h-6 w-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">Cloud Migration</h3>
                      <p className="text-gray-400">Seamless transition to cloud infrastructure</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 bg-purple-900/40 rounded-full flex items-center justify-center">
                      <MessageSquare className="h-6 w-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">Digital Communication</h3>
                      <p className="text-gray-400">Modern communication and collaboration tools</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="space-y-6">
              <Badge className="w-fit bg-orange-900/40 text-orange-300 border-orange-700/50">Digital Transformation</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Digital Transformation Services</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Transform your business for the digital age with our comprehensive digital transformation 
                  services. We help you leverage technology to improve efficiency, enhance customer experiences, 
                  and create new revenue streams.
                </p>
                <p>
                  Our approach focuses on practical, incremental changes that deliver immediate value while 
                  building toward long-term digital maturity.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  "Process Automation & Optimization",
                  "Cloud Infrastructure Setup",
                  "Digital Communication Systems",
                  "E-commerce Platform Development",
                  "Mobile App Solutions"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="h-2 w-2 bg-orange-400 rounded-full"></div>
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">How We Work</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Our proven process ensures successful project delivery
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We start by understanding your business, challenges, and goals through comprehensive analysis."
              },
              {
                step: "02",
                title: "Strategy",
                description: "Based on our findings, we develop a tailored strategy and detailed project roadmap."
              },
              {
                step: "03",
                title: "Implementation",
                description: "Our expert team executes the plan with regular updates and quality checks."
              },
              {
                step: "04",
                title: "Optimization",
                description: "We continuously monitor and optimize to ensure maximum ROI and long-term success."
              }
            ].map((phase, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="h-16 w-16 bg-white text-black rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  {phase.step}
                </div>
                <h3 className="text-xl font-bold text-white">{phase.title}</h3>
                <p className="text-gray-300">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Flexible Pricing Options</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choose the pricing model that works best for your business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Project-Based",
                price: "Custom Quote",
                description: "Perfect for specific projects with clear scope and timelines",
                features: [
                  "Fixed pricing for defined scope",
                  "Dedicated project team",
                  "Regular progress updates",
                  "Quality assurance testing",
                  "Post-launch support"
                ]
              },
              {
                name: "Retainer",
                price: "Monthly",
                description: "Ongoing support and continuous improvement services",
                features: [
                  "Dedicated team allocation",
                  "Priority support",
                  "Monthly strategy sessions",
                  "Continuous optimization",
                  "Flexible scope adjustments"
                ]
              },
              {
                name: "Enterprise",
                price: "Custom",
                description: "Comprehensive solutions for large organizations",
                features: [
                  "Custom solution development",
                  "Dedicated account management",
                  "24/7 priority support",
                  "Advanced security features",
                  "Custom integrations"
                ]
              }
            ].map((plan, index) => (
              <Card key={index} className={`bg-black/80 backdrop-blur-sm border ${index === 1 ? 'border-blue-500' : 'border-white/10'}`}>
                <CardContent className="p-8">
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                    <p className="text-gray-300">{plan.description}</p>
                    <div className="text-3xl font-bold text-blue-400">{plan.price}</div>
                    <ul className="space-y-3 text-left">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="h-2 w-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full bg-white text-black hover:bg-gray-100">
                      Get Quote
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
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
              Let's discuss how our services can help you achieve your goals and drive growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Schedule Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                View Portfolio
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
