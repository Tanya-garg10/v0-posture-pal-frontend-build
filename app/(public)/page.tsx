import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle, Zap, BarChart3, Bell, Lightbulb, Camera } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">PosturePal</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/login">
              <Button className="bg-primary hover:bg-primary/90">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground leading-tight text-balance">
            Perfect Your Posture in Real-Time
          </h1>
          <p className="text-xl text-muted-foreground text-balance">
            PosturePal uses AI to monitor your posture, detect issues, and provide personalized recommendations for a healthier you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/login">
              <Button className="bg-primary hover:bg-primary/90 h-12 px-8 text-lg">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button variant="outline" className="h-12 px-8 text-lg">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-foreground">Powerful Features</h2>
            <p className="text-lg text-muted-foreground">Everything you need to improve your posture</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Camera,
                title: 'Live Monitoring',
                description: 'Real-time posture analysis with AI-powered detection',
              },
              {
                icon: BarChart3,
                title: 'Advanced Analytics',
                description: 'Track your progress with detailed insights and heatmaps',
              },
              {
                icon: Bell,
                title: 'Smart Alerts',
                description: 'Get notified instantly when posture issues are detected',
              },
              {
                icon: Lightbulb,
                title: 'Personalized Tips',
                description: 'AI-generated recommendations tailored to your needs',
              },
              {
                icon: Zap,
                title: 'Instant Feedback',
                description: 'Real-time corrections with visual and audio cues',
              },
              {
                icon: BarChart3,
                title: 'Progress Tracking',
                description: 'Weekly and monthly analytics to celebrate your wins',
              },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={idx} className="bg-white rounded-lg p-8 border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground text-center mb-16">Why Choose PosturePal?</h2>

          <div className="space-y-6">
            {[
              'Reduce back and neck pain with proper posture alignment',
              'Improve productivity and focus throughout your workday',
              'Prevent long-term musculoskeletal injuries',
              'Get personalized exercises based on your posture patterns',
              'Join thousands of satisfied users improving their health',
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <p className="text-lg text-foreground">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-foreground">Loved by Users</h2>
            <p className="text-lg text-muted-foreground">See what our community is saying</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Chen',
                role: 'Software Engineer',
                quote: 'PosturePal has been a game-changer for my back pain. I can finally focus on work without constant discomfort!',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
              },
              {
                name: 'James Rodriguez',
                role: 'Student',
                quote: 'The real-time alerts keep me accountable. My posture has improved dramatically in just 2 weeks.',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james',
              },
              {
                name: 'Emily Watson',
                role: 'Freelancer',
                quote: 'I love the personalized recommendations. They feel like having a personal trainer watching over me.',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emily',
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-lg p-8 border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-foreground italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-foreground">Ready to Transform Your Posture?</h2>
          <p className="text-lg text-muted-foreground">Join thousands of users already experiencing better health and productivity</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/login">
              <Button className="bg-primary hover:bg-primary/90 h-12 px-8 text-lg">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground">No credit card required • 14-day free trial</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold">PosturePal</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li><a href="#" className="hover:opacity-100">Features</a></li>
                <li><a href="#" className="hover:opacity-100">Pricing</a></li>
                <li><a href="#" className="hover:opacity-100">Updates</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li><a href="#" className="hover:opacity-100">About</a></li>
                <li><a href="#" className="hover:opacity-100">Blog</a></li>
                <li><a href="#" className="hover:opacity-100">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm opacity-75">
                <li><a href="#" className="hover:opacity-100">Privacy</a></li>
                <li><a href="#" className="hover:opacity-100">Terms</a></li>
                <li><a href="#" className="hover:opacity-100">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-sm text-center opacity-75">
            <p>&copy; 2024 PosturePal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
