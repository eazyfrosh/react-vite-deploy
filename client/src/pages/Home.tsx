import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Clock, TrendingUp, Users, DollarSign, CheckCircle } from 'lucide-react';

/* Homepage - Public Landing Page
   Design: Fintech Glassmorphism with hero section, features, testimonials, and stats */

export default function Home() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Transfer money in seconds with our optimized payment system',
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description: 'Your funds are protected with military-grade encryption',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Manage your finances anytime, anywhere from any device',
    },
    {
      icon: TrendingUp,
      title: 'Smart Analytics',
      description: 'Track spending patterns and get personalized insights',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Entrepreneur',
      content: 'NovaBank has revolutionized how I manage my business finances. The interface is intuitive and the transfers are instant.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    },
    {
      name: 'Michael Chen',
      role: 'Freelancer',
      content: 'Finally, a bank that understands modern needs. The app is sleek, fast, and I love the spending analytics.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    },
    {
      name: 'Emma Davis',
      role: 'Student',
      content: 'No hidden fees, no complicated processes. NovaBank makes banking simple and transparent.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    },
  ];

  const stats = [
    { value: '500K+', label: 'Active Users' },
    { value: '$2.5B+', label: 'Transactions' },
    { value: '150+', label: 'Countries' },
    { value: '99.9%', label: 'Uptime' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold">NB</span>
            </div>
            <span className="font-bold text-lg text-foreground">NovaBank</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => setLocation('/')} className="text-foreground hover:text-cyan-400 transition-colors">Home</button>
            <button onClick={() => setLocation('/services')} className="text-muted-foreground hover:text-foreground transition-colors">Services</button>
            <button onClick={() => setLocation('/about')} className="text-muted-foreground hover:text-foreground transition-colors">About</button>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => setLocation('/login')}
              variant="outline"
              className="border-white/10 text-foreground hover:bg-white/5"
            >
              Login
            </Button>
            <Button
              onClick={() => setLocation('/signup')}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Background gradient effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <main className="relative">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-32 space-y-8">
          <div className="text-center space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20">
              <span className="text-cyan-400 text-sm font-semibold">Welcome to the Future of Banking</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
              Smart Banking for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Future</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience banking reimagined. Fast transfers, zero fees, and complete control over your finances—all in one beautiful app.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4">
              <Button
                onClick={() => setLocation('/signup')}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold h-12 px-8"
              >
                Open Account
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => setLocation('/services')}
                size="lg"
                variant="outline"
                className="border-white/10 text-foreground hover:bg-white/5 font-semibold h-12 px-8"
              >
                Explore Services
              </Button>
            </div>
          </div>

          {/* Hero Card Illustration */}
          <div className="mt-16 relative">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Account Balance', value: '$12,847.50', icon: '💰' },
                  { label: 'Monthly Savings', value: '+$2,345', icon: '📈' },
                  { label: 'Transactions', value: '24 this month', icon: '💳' },
                ].map((item, idx) => (
                  <div key={idx} className="text-center space-y-2">
                    <span className="text-4xl">{item.icon}</span>
                    <p className="text-muted-foreground text-sm">{item.label}</p>
                    <p className="text-2xl font-bold text-foreground">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-foreground">Why Choose NovaBank?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We've reimagined banking to be faster, simpler, and more secure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-4 hover:bg-white/8 transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 space-y-12">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-12 space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-foreground">Trusted by Millions</h2>
              <p className="text-muted-foreground text-lg">Join our growing community of smart investors</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center space-y-2">
                  <p className="text-4xl font-bold text-cyan-400">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-foreground">What Our Users Say</h2>
            <p className="text-muted-foreground text-lg">Real stories from real customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-foreground italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-20">
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 backdrop-blur-xl border border-white/10 rounded-2xl p-12 text-center space-y-6">
            <h2 className="text-4xl font-bold text-foreground">Ready to Get Started?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join thousands of users who are already enjoying smarter banking
            </p>
            <Button
              onClick={() => setLocation('/signup')}
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold h-12 px-8"
            >
              Create Your Account
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">NB</span>
                  </div>
                  <span className="font-bold text-foreground">NovaBank</span>
                </div>
                <p className="text-sm text-muted-foreground">Modern banking for the digital age</p>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-foreground text-sm">Product</p>
                <button onClick={() => setLocation('/services')} className="text-sm text-muted-foreground hover:text-foreground transition-colors block">Services</button>
                <button onClick={() => setLocation('/about')} className="text-sm text-muted-foreground hover:text-foreground transition-colors block">About</button>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-foreground text-sm">Support</p>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors block">Help Center</a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors block">Contact</a>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-foreground text-sm">Legal</p>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors block">Privacy</a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors block">Terms</a>
              </div>
            </div>
            <div className="border-t border-white/10 pt-8 text-center text-sm text-muted-foreground">
              <p>&copy; 2024 NovaBank. All rights reserved. This is a demo application.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
