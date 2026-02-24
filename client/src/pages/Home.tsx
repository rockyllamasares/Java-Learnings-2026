import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BookOpen, Code2, Zap, TrendingUp } from "lucide-react";

/**
 * Design Philosophy: Modern, professional Java learning hub
 * - Clean typography with clear hierarchy
 * - Blue gradient hero with tech aesthetic
 * - Card-based layout for learning phases
 * - Emphasis on progress and structured learning
 */

export default function Home() {
  const phases = [
    {
      number: 1,
      title: "Core Fundamentals",
      description: "Master Java syntax, OOP principles, and essential APIs",
      icon: BookOpen,
      color: "from-blue-500 to-blue-600",
    },
    {
      number: 2,
      title: "Intermediate Concepts",
      description: "Explore concurrency, functional programming, and testing",
      icon: Code2,
      color: "from-cyan-500 to-blue-500",
    },
    {
      number: 3,
      title: "Web Development",
      description: "Build backend applications with Spring Boot and APIs",
      icon: Zap,
      color: "from-teal-500 to-cyan-500",
    },
    {
      number: 4,
      title: "Modern Ecosystem",
      description: "Learn AI integration, cloud-native, and emerging trends",
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">J</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900">Java Learning Hub</h1>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/roadmap" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
              Roadmap
            </Link>
            <Link href="/best-practices" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
              Best Practices
            </Link>
            <Button variant="default" className="bg-blue-600 hover:bg-blue-700">
              Get Started
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                  Master Java in 2026
                </h2>
                <p className="text-xl text-slate-600 leading-relaxed">
                  A comprehensive learning roadmap from fundamentals to advanced topics. Track your progress, learn best practices, and join thousands of developers building the future.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/roadmap">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Start Learning
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-slate-300">
                  View Guide
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-blue-600">4</p>
                  <p className="text-sm text-slate-600">Learning Phases</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-cyan-600">50+</p>
                  <p className="text-sm text-slate-600">Topics Covered</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-teal-600">100%</p>
                  <p className="text-sm text-slate-600">Progress Track</p>
                </div>
              </div>
            </div>

            <div className="relative h-96 lg:h-full">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/uI5Y3HRxuGy66BREmTZf8T/sandbox/7qY2qfgSgrkUyzq22mpHmC-img-1_1771896952000_na1fn_amF2YS1oZXJvLW1haW4.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvdUk1WTNIUnh1R3k2NkJSRW1UWmY4VC9zYW5kYm94LzdxWTJxZmdTZ3JrVXl6cTIybXBIbUMtaW1nLTFfMTc3MTg5Njk1MjAwMF9uYTFmbl9hbUYyWVMxb1pYSnZMVzFoYVc0LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=H3gMoVctHtzeBIdBeFMAMajDsuFGuCA9KZt1y6a4Lb63rZQhRKLnxPMzT4MF91QhVSmf4alMAj2KANhxa2SaQ3cDg9Jj8-N8ZXOQ5ThhFzvdeHMMBmoqVOrh7V5WUHAEgED8TrtAkfDNlN7Ky4Eegkkw9CA44-OfoLVz3LOUhDXqI75hC8ii0jXyTkY99MN9hvBuG6C9AYLP2ugdSewRQ6ecJaM6dDVg3C6GUvJwTkrg7sSh1r-ml56WOYP-vOAHywsmKwXlzQHaSGFMEqVguELLMI9AxMjEdtgmdPhd~zhX7Sse~Gf2kCmPOWSfuhYOVEVJuErFDmniA4W8GVftgA__"
                alt="Java Learning Hero"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Learning Phases Overview */}
      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-slate-900">Your Learning Journey</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Follow a structured path through four comprehensive phases, each building upon the last
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((phase) => {
              const Icon = phase.icon;
              return (
                <div
                  key={phase.number}
                  className="group relative overflow-hidden rounded-xl bg-white border border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${phase.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                  <div className="relative p-6 space-y-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${phase.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                        Phase {phase.number}
                      </p>
                      <h3 className="text-xl font-bold text-slate-900 mt-1">{phase.title}</h3>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed">{phase.description}</p>
                    <div className="pt-4 border-t border-slate-100">
                      <Link href="/roadmap" className="text-blue-600 hover:text-blue-700 font-semibold text-sm inline-flex items-center gap-2 group/link">
                        Explore →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container max-w-4xl mx-auto px-4 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-white">Ready to Start Your Java Journey?</h2>
            <p className="text-lg text-blue-100">
              Access the complete roadmap, track your progress, and master Java with our comprehensive learning guide
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/roadmap">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                View Full Roadmap
              </Button>
            </Link>
            <Link href="/best-practices">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Best Practices
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="text-white font-bold">Java Learning Hub</h3>
              <p className="text-sm">Comprehensive Java learning roadmap for 2026</p>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-semibold">Navigation</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/roadmap" className="hover:text-white transition-colors">Roadmap</Link></li>
                <li><Link href="/best-practices" className="hover:text-white transition-colors">Best Practices</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-semibold">Learning</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Fundamentals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Intermediate</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Advanced</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-semibold">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Java Learning Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
