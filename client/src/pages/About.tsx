import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, Award, Globe, Users, Heart, Zap } from 'lucide-react';

/* About Page - Company information and team */

export default function About() {
  const [, setLocation] = useLocation();

  const team = [
    { name: 'Alex Morgan', role: 'CEO & Founder', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    { name: 'Sarah Chen', role: 'CTO', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    { name: 'Michael Johnson', role: 'CFO', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
    { name: 'Emma Davis', role: 'Head of Product', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
  ];

  const values = [
    { icon: Shield, title: 'Security First', description: 'Your financial security is our top priority' },
    { icon: Heart, title: 'Customer Centric', description: 'We build for our users, not for profit margins' },
    { icon: Globe, title: 'Global Vision', description: 'Banking without borders for everyone' },
    { icon: Zap, title: 'Innovation', description: 'Constantly pushing the boundaries of fintech' },
  ];

  const trustIndicators = [
    { label: 'FDIC Insured', icon: '🛡️' },
    { label: '256-bit Encryption', icon: '🔐' },
    { label: 'SOC 2 Certified', icon: '✓' },
    { label: '24/7 Monitoring', icon: '👁️' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation('/')}
              className="p-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-all"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-foreground">About NovaBank</h1>
          </div>
        </div>
      </header>

      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <main className="relative">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Reimagining Banking for Everyone
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              NovaBank was founded with a simple mission: to make banking accessible, transparent, and enjoyable for everyone.
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-foreground">Our Story</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2020, NovaBank emerged from frustration with traditional banking. Our founders believed that banking could be better—faster, cheaper, and more transparent.
                </p>
                <p>
                  Today, we serve over 500,000 customers across 150 countries, processing billions in transactions while maintaining our commitment to simplicity and security.
                </p>
                <p>
                  We're not just a bank; we're a movement toward financial freedom and empowerment.
                </p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Founded', value: '2020' },
                  { label: 'Customers', value: '500K+' },
                  { label: 'Countries', value: '150+' },
                  { label: 'Transactions', value: '$2.5B+' },
                ].map((stat, idx) => (
                  <div key={idx} className="text-center space-y-1">
                    <p className="text-2xl font-bold text-cyan-400">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
              <p className="text-muted-foreground">
                To democratize financial services by providing secure, transparent, and accessible banking to everyone, regardless of their background or location.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
              <p className="text-muted-foreground">
                A world where banking is seamless, fair, and empowering—where technology serves humanity, not the other way around.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-12">
          <div className="text-center space-y-4">
            <h3 className="text-3xl font-bold text-foreground">Our Core Values</h3>
            <p className="text-muted-foreground">What drives everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-4 text-center hover:bg-white/8 transition-all">
                  <div className="flex justify-center">
                    <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                  </div>
                  <h4 className="font-semibold text-foreground">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Team Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-12">
          <div className="text-center space-y-4">
            <h3 className="text-3xl font-bold text-foreground">Leadership Team</h3>
            <p className="text-muted-foreground">Experienced professionals dedicated to your success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 text-center space-y-4">
                <img src={member.avatar} alt={member.name} className="w-20 h-20 rounded-full mx-auto border-2 border-cyan-500/30" />
                <div>
                  <h4 className="font-semibold text-foreground">{member.name}</h4>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trust & Security */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-12">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-12 space-y-8">
            <div className="text-center space-y-4">
              <h3 className="text-3xl font-bold text-foreground">Trust & Security</h3>
              <p className="text-muted-foreground">Your security is our responsibility</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {trustIndicators.map((indicator, idx) => (
                <div key={idx} className="text-center space-y-2">
                  <span className="text-4xl">{indicator.icon}</span>
                  <p className="text-sm font-semibold text-foreground">{indicator.label}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-8 space-y-4">
              <h4 className="font-semibold text-foreground">Security Features</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span>
                  All data encrypted with 256-bit SSL encryption
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span>
                  Multi-factor authentication on all accounts
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span>
                  Funds insured up to $250,000 by FDIC
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span>
                  24/7 fraud monitoring and detection
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 backdrop-blur-xl border border-white/10 rounded-2xl p-12 text-center space-y-6">
            <h2 className="text-3xl font-bold text-foreground">Join Our Community</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Be part of the banking revolution. Open your account today and experience the future of finance.
            </p>
            <Button
              onClick={() => setLocation('/signup')}
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold h-12 px-8"
            >
              Get Started
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
