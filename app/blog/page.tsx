import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/ui/navbar"
import { ArrowRight, Calendar, Clock, User, Search, Filter, TrendingUp, Lightbulb, BookOpen, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react"

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge className="w-fit bg-white/10 text-white border-white/20">Blog & Insights</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-white bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text">
              Industry Insights & Expert Analysis
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Stay informed with the latest trends, expert opinions, and actionable insights 
              from our team of industry specialists.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Subscribe to Newsletter
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                Browse Categories
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-black border-b border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-3 bg-black/80 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {["All", "Technology", "Business", "Strategy", "Innovation", "Case Studies"].map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  size="sm"
                  className={category === "All" ? "bg-white text-black" : "border-white/10 text-gray-300 hover:bg-white/10"}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <Badge className="w-fit bg-yellow-900/40 text-yellow-300 border-yellow-700/50">Featured Article</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Editor's Pick</h2>
          </div>

          <Card className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-white/10 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="p-8 space-y-6">
                  <Badge className="w-fit bg-blue-900/40 text-blue-300 border-blue-700/50">Technology Trends</Badge>
                  <h3 className="text-3xl font-bold text-white">
                    The Future of Business: AI Integration Strategies for 2024 and Beyond
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Explore how leading companies are leveraging artificial intelligence to transform their operations, 
                    enhance customer experiences, and gain competitive advantages in an increasingly digital marketplace.
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>Dr. Sarah Johnson</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>Dec 10, 2024</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>8 min read</span>
                    </div>
                  </div>
                  <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
                <div className="h-64 lg:h-auto bg-gradient-to-br from-blue-600 to-purple-600 relative">
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <BookOpen className="h-16 w-16 text-white/50" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Recent Articles Grid */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Recent Articles</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Latest insights from our expert team
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Digital Transformation: A Complete Guide for Modern Businesses",
                excerpt: "Learn the essential steps and strategies for successful digital transformation in today's competitive landscape.",
                category: "Digital Transformation",
                author: "Michael Chen",
                date: "Dec 8, 2024",
                readTime: "6 min",
                image: "/blog/digital-transformation.jpg"
              },
              {
                title: "Maximizing ROI: Data-Driven Decision Making Strategies",
                excerpt: "Discover how to leverage data analytics to make informed decisions that drive measurable business results.",
                category: "Data Analytics",
                author: "Emily Rodriguez",
                date: "Dec 6, 2024",
                readTime: "5 min",
                image: "/blog/data-analytics.jpg"
              },
              {
                title: "Customer Experience Excellence: Building Lasting Relationships",
                excerpt: "Explore proven strategies for creating exceptional customer experiences that build loyalty and drive growth.",
                category: "Customer Experience",
                author: "David Kim",
                date: "Dec 4, 2024",
                readTime: "7 min",
                image: "/blog/customer-experience.jpg"
              },
              {
                title: "Cloud Migration Best Practices: Lessons from 100+ Projects",
                excerpt: "Key insights and practical tips for successful cloud migration based on extensive real-world experience.",
                category: "Cloud Computing",
                author: "Lisa Thompson",
                date: "Dec 2, 2024",
                readTime: "8 min",
                image: "/blog/cloud-migration.jpg"
              },
              {
                title: "The Psychology of User Experience: Design Principles That Convert",
                excerpt: "Understanding the psychological factors that influence user behavior and how to apply them in design.",
                category: "UX Design",
                author: "Alex Martinez",
                date: "Nov 30, 2024",
                readTime: "6 min",
                image: "/blog/ux-psychology.jpg"
              },
              {
                title: "Scaling Startups: Technology Strategies for Growth",
                excerpt: "Essential technology considerations and strategies for startups looking to scale efficiently.",
                category: "Startups",
                author: "Rachel Green",
                date: "Nov 28, 2024",
                readTime: "5 min",
                image: "/blog/startup-scaling.jpg"
              }
            ].map((article, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10 overflow-hidden group">
                <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-900 relative">
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <BookOpen className="h-12 w-12 text-white/30" />
                  </div>
                  <Badge className="absolute top-4 left-4 bg-white/20 text-white border-white/30">
                    {article.category}
                  </Badge>
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-300 text-sm line-clamp-3">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="text-blue-400 hover:text-blue-300 p-0">
                    Read More
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Explore by Category</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Find content that matters to you
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Technology",
                count: 24,
                icon: Lightbulb,
                description: "Latest tech trends and innovations"
              },
              {
                name: "Business Strategy",
                count: 18,
                icon: TrendingUp,
                description: "Strategic insights for growth"
              },
              {
                name: "Case Studies",
                count: 15,
                icon: BookOpen,
                description: "Real-world success stories"
              },
              {
                name: "Innovation",
                count: 12,
                icon: Lightbulb,
                description: "Creative solutions and ideas"
              }
            ].map((category, index) => (
              <Card key={index} className="bg-black/80 backdrop-blur-sm border-white/10 hover:border-blue-400 transition-colors cursor-pointer group">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-blue-900/40 transition-colors">
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                  <p className="text-gray-400 text-sm">{category.description}</p>
                  <div className="text-blue-400 text-sm font-medium">{category.count} articles</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-white/10">
            <CardContent className="p-12 text-center space-y-6">
              <div className="h-16 w-16 bg-white/10 rounded-full flex items-center justify-center mx-auto">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white">Stay Updated with Our Newsletter</h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Get the latest insights, trends, and expert analysis delivered straight to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                />
                <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                  Subscribe
                </Button>
              </div>
              <p className="text-gray-400 text-sm">
                Join 10,000+ professionals. Unsubscribe anytime.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Popular Tags */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Popular Topics</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore trending subjects in our community
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Artificial Intelligence",
              "Digital Transformation",
              "Cloud Computing",
              "Data Analytics",
              "Customer Experience",
              "Machine Learning",
              "Business Strategy",
              "Innovation",
              "UX Design",
              "Startups",
              "Technology Trends",
              "Leadership",
              "Agile Methodology",
              "Cybersecurity",
              "Mobile Development",
              "E-commerce",
              "Marketing Strategy",
              "Product Management",
              "DevOps",
              "Blockchain"
            ].map((tag, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-white/10 text-gray-300 hover:bg-white/20 cursor-pointer transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Have a Topic You'd Like Us to Cover?
            </h2>
            <p className="text-xl text-gray-300">
              We're always looking for new ideas and perspectives to share with our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Suggest a Topic
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-neutral-600 text-neutral-300 hover:bg-neutral-800">
                Become a Contributor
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
