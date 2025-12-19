import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/ui/navbar"
import { ArrowRight, ExternalLink, TrendingUp, Users, Award, Calendar, MapPin, Mail, Phone, Linkedin, Twitter, Facebook } from "lucide-react"

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge className="w-fit bg-white/10 text-white border-white/20">Our Work</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text">
              Portfolio & Success Stories
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Explore our portfolio of successful projects and discover how we've helped businesses 
              transform their operations and achieve remarkable results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                Download Case Studies
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-4">
              <div className="text-4xl font-bold text-white">150+</div>
              <p className="text-gray-400">Projects Completed</p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold text-white">85%</div>
              <p className="text-gray-400">Average ROI Increase</p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold text-white">50+</div>
              <p className="text-gray-400">Industries Served</p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold text-white">4.9/5</div>
              <p className="text-gray-400">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Recent success stories showcasing our expertise and impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "E-commerce Platform Redesign",
                client: "RetailMax Inc.",
                category: "Digital Transformation",
                description: "Complete overhaul of e-commerce platform resulting in 180% increase in conversions and 60% reduction in cart abandonment.",
                image: "/projects/ecommerce.jpg",
                results: ["180% conversion increase", "60% cart abandonment reduction", "45% average order value increase"],
                technologies: ["React", "Node.js", "MongoDB", "AWS"],
                duration: "6 months",
                team: "8 members"
              },
              {
                title: "Supply Chain Automation System",
                client: "LogisticsPro Solutions",
                category: "Process Automation",
                description: "Implemented AI-powered supply chain management system reducing operational costs by 40% and improving delivery times by 35%.",
                image: "/projects/supply-chain.jpg",
                results: ["40% cost reduction", "35% faster delivery", "90% accuracy improvement"],
                technologies: ["Python", "TensorFlow", "Azure", "Power BI"],
                duration: "8 months",
                team: "12 members"
              },
              {
                title: "Customer Experience Platform",
                client: "ServiceFirst Bank",
                category: "Customer Experience",
                description: "Developed comprehensive customer experience platform increasing customer satisfaction by 85% and reducing support tickets by 70%.",
                image: "/projects/customer-platform.jpg",
                results: ["85% satisfaction increase", "70% support reduction", "200% NPS improvement"],
                technologies: ["Vue.js", "Java", "PostgreSQL", "Docker"],
                duration: "5 months",
                team: "10 members"
              },
              {
                title: "Data Analytics Dashboard",
                client: "HealthPlus Medical",
                category: "Data Analytics",
                description: "Created real-time analytics dashboard enabling data-driven decisions and reducing reporting time by 75%.",
                image: "/projects/analytics.jpg",
                results: ["75% time savings", "300% data utilization", "95% accuracy"],
                technologies: ["Tableau", "Python", "SQL", "Apache Spark"],
                duration: "4 months",
                team: "6 members"
              },
              {
                title: "Mobile Banking App",
                client: "QuickBank Finance",
                category: "Mobile Development",
                description: "Launched mobile banking app with 500K+ downloads and 4.8-star rating, transforming customer engagement.",
                image: "/projects/mobile-app.jpg",
                results: ["500K+ downloads", "4.8-star rating", "300% engagement increase"],
                technologies: ["React Native", "Firebase", "Node.js", "MongoDB"],
                duration: "7 months",
                team: "9 members"
              },
              {
                title: "AI-Powered CRM System",
                client: "SalesDrive Corp",
                category: "AI Integration",
                description: "Implemented intelligent CRM system increasing lead conversion by 150% and sales productivity by 80%.",
                image: "/projects/crm-system.jpg",
                results: ["150% conversion increase", "80% productivity boost", "200% lead quality"],
                technologies: ["Salesforce", "Python", "Machine Learning", "AWS"],
                duration: "6 months",
                team: "11 members"
              }
            ].map((project, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10 overflow-hidden group">
                <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600 relative">
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-2xl font-bold mb-2">{project.title}</div>
                      <div className="text-sm opacity-80">{project.client}</div>
                    </div>
                  </div>
                  <Badge className="absolute top-4 left-4 bg-white/20 text-white border-white/30">
                    {project.category}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <p className="text-gray-300 text-sm">{project.description}</p>
                    
                    <div className="space-y-3">
                      <div className="text-sm font-semibold text-white">Key Results:</div>
                      <div className="space-y-1">
                        {project.results.map((result, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <TrendingUp className="h-3 w-3 text-green-400" />
                            <span className="text-gray-400 text-xs">{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="text-sm font-semibold text-white">Technologies:</div>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs bg-white/10 text-gray-300">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{project.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          <span>{project.team}</span>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="text-blue-400 hover:text-blue-300 p-0">
                        View Case Study
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Detailed Case Studies</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              In-depth analysis of our most impactful projects
            </p>
          </div>

          <div className="space-y-12">
            {[
              {
                title: "Transforming Retail Operations with AI",
                client: "Global Retail Chain",
                challenge: "Manual inventory management and inefficient customer service leading to lost sales and high operational costs.",
                solution: "Implemented AI-powered inventory forecasting and intelligent customer service chatbots with real-time analytics.",
                process: "Conducted thorough business analysis, developed custom AI models, integrated with existing systems, and trained staff.",
                results: {
                  metrics: [
                    { label: "Inventory Accuracy", value: "95%", improvement: "+40%" },
                    { label: "Customer Satisfaction", value: "4.8/5", improvement: "+35%" },
                    { label: "Operational Costs", value: "-45%", improvement: "Reduction" },
                    { label: "Sales Growth", value: "28%", improvement: "Annual" }
                  ],
                  testimonial: "The AI transformation completely revolutionized our operations. We're now more efficient and our customers are happier than ever."
                }
              },
              {
                title: "Digital Banking Transformation",
                client: "Regional Bank",
                challenge: "Outdated legacy systems, poor user experience, and inability to compete with fintech startups.",
                solution: "Complete digital transformation including mobile app, online banking platform, and backend modernization.",
                process: "Phased approach starting with customer research, followed by agile development, and comprehensive testing.",
                results: {
                  metrics: [
                    { label: "Mobile Adoption", value: "78%", improvement: "+250%" },
                    { label: "Transaction Speed", value: "2.3s", improvement: "-80%" },
                    { label: "Customer Retention", value: "92%", improvement: "+18%" },
                    { label: "Digital Revenue", value: "45%", improvement: "of total" }
                  ],
                  testimonial: "The digital platform has positioned us as a leader in our market. Our customers love the new experience."
                }
              }
            ].map((study, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-8">
                  <div className="grid lg:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <div>
                        <Badge className="mb-4 bg-blue-900/40 text-blue-300 border-blue-700/50">Case Study</Badge>
                        <h3 className="text-2xl font-bold text-white mb-2">{study.title}</h3>
                        <p className="text-blue-400">{study.client}</p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-2">The Challenge</h4>
                          <p className="text-gray-300">{study.challenge}</p>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-2">Our Solution</h4>
                          <p className="text-gray-300">{study.solution}</p>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-2">The Process</h4>
                          <p className="text-gray-300">{study.process}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Results Achieved</h4>
                        <div className="grid grid-cols-2 gap-4">
                          {study.results.metrics.map((metric, idx) => (
                            <div key={idx} className="text-center p-4 bg-white/5 rounded-lg">
                              <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
                              <div className="text-sm text-gray-400 mb-1">{metric.label}</div>
                              <div className="text-xs text-green-400">{metric.improvement}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-lg border border-white/10">
                        <div className="flex items-start gap-3">
                          <Award className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                          <div>
                            <p className="text-gray-300 italic">"{study.results.testimonial}"</p>
                            <p className="text-sm text-gray-400 mt-2">- CEO, {study.client}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Industries We Serve</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Extensive experience across diverse sectors
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              "Retail & E-commerce",
              "Banking & Finance",
              "Healthcare",
              "Manufacturing",
              "Logistics & Supply Chain",
              "Technology",
              "Education",
              "Real Estate",
              "Hospitality",
              "Insurance",
              "Energy",
              "Telecommunications"
            ].map((industry, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-white">{industry}</h3>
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
              Ready to Create Your Success Story?
            </h2>
            <p className="text-xl text-gray-300">
              Let's discuss how we can help you achieve similar results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                Schedule Consultation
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
