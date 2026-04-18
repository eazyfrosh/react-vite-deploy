import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Send, Wallet, Zap, CreditCard, ArrowRight, CheckCircle } from 'lucide-react';

/* Services Page - Display all available banking services */

export default function Services() {
  const [, setLocation] = useLocation();

  const services = [
    {
      icon: Send,
      title: 'Money Transfers',
      description: 'Send money instantly to anyone, anywhere. No hidden fees, no delays.',
      features: ['Instant transfers', 'Low fees', 'Global reach', 'Real-time tracking'],
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Wallet,
      title: 'Savings Accounts',
      description: 'Grow your wealth with competitive interest rates and flexible terms.',
      features: ['High APY', 'No minimums', 'Flexible withdrawal', 'Goal tracking'],
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Zap,
      title: 'Quick Loans',
      description: 'Get instant access to funds when you need them most.',
      features: ['Fast approval', 'Flexible terms', 'Competitive rates', 'Easy repayment'],
      color: 'from-orange-500 to-red-600',
    },
    {
      icon: CreditCard,
      title: 'Virtual Cards',
      description: 'Create unlimited virtual cards for secure online shopping.',
      features: ['Instant issuance', 'Spending controls', 'Auto-block', 'Disposable'],
      color: 'from-purple-500 to-pink-600',
    },
  ];

  const benefits = [
    { icon: CheckCircle, text: 'Bank-level security' },
    { icon: CheckCircle, text: '24/7 customer support' },
    { icon: CheckCircle, text: 'Zero hidden fees' },
    { icon: CheckCircle, text: 'FDIC insured' },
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
            <h1 className="text-2xl font-bold text-foreground">Our Services</h1>
          </div>
          <Button
            onClick={() => setLocation('/signup')}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
          >
            Get Started
          </Button>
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
              Everything You Need for Modern Banking
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive financial solutions designed for your lifestyle
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-6 hover:bg-white/8 transition-all duration-300">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    {service.features.map((feature, fidx) => (
                      <div key={fidx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    onClick={() => setLocation('/signup')}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-12">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-12 space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-foreground">Why Trust NovaBank?</h2>
              <p className="text-muted-foreground">Industry-leading security and reliability</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <div key={idx} className="flex items-center gap-3">
                    <Icon className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                    <span className="text-foreground font-medium">{benefit.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing Comparison */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-foreground">Transparent Pricing</h2>
            <p className="text-muted-foreground">No hidden fees, no surprises</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-foreground font-semibold">Service</th>
                  <th className="text-center py-4 px-4 text-foreground font-semibold">Fee</th>
                  <th className="text-center py-4 px-4 text-foreground font-semibold">Speed</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { service: 'Domestic Transfer', fee: 'Free', speed: 'Instant' },
                  { service: 'International Transfer', fee: '$2.99', speed: '1-2 days' },
                  { service: 'Account Maintenance', fee: 'Free', speed: '-' },
                  { service: 'Virtual Card', fee: 'Free', speed: 'Instant' },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-foreground">{row.service}</td>
                    <td className="py-4 px-4 text-center text-cyan-400 font-semibold">{row.fee}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">{row.speed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 backdrop-blur-xl border border-white/10 rounded-2xl p-12 text-center space-y-6">
            <h2 className="text-3xl font-bold text-foreground">Ready to Experience Modern Banking?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Open your account today and get instant access to all our services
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
      </main>
    </div>
  );
}
