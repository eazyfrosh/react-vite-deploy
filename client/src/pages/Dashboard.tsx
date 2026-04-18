import { useState, useMemo } from 'react';
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { mockAccounts, mockCards, mockTransactions, mockSpendingAnalytics, categoryColors, quickActions } from '@/lib/mockData';
import { ChevronRight, LogOut, Settings, Eye, EyeOff, TrendingUp, TrendingDown, Send, Plus, Minus, Share2, Menu, X } from 'lucide-react';
import { toast } from 'sonner';

/* Dashboard Page - Fintech Glassmorphism Design
   Displays: Account balance, recent transactions, virtual cards, quick actions
   Features: Currency toggle, transaction filtering, card management */

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [showBalance, setShowBalance] = useState(true);
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'GBP'>('USD');
  const [selectedCard, setSelectedCard] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* Redirect to dashboard if user tries to access root */
  React.useEffect(() => {
    if (window.location.pathname === '/') {
      setLocation('/dashboard');
    }
  }, []);

  const exchangeRates = { USD: 1, EUR: 0.92, GBP: 0.79 };
  const currencySymbols = { USD: '$', EUR: '€', GBP: '£' };

  const primaryAccount = mockAccounts[0];
  const convertedBalance = (primaryAccount.balance * exchangeRates[currency]).toFixed(2);
  const recentTransactions = mockTransactions.slice(0, 5);

  const handleQuickAction = (actionId: string) => {
    if (actionId === 'send') {
      setLocation('/transfer');
    } else {
      toast.info(`${actionId.charAt(0).toUpperCase() + actionId.slice(1)} feature coming soon`);
    }
  };

  const handleLogout = () => {
    logout();
    setLocation('/login');
    toast.success('Logged out successfully');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`fixed left-0 top-0 h-screen w-64 bg-card border-r border-white/10 transform transition-transform duration-300 z-50 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 space-y-8">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold">NB</span>
              </div>
              <span className="font-bold text-lg text-foreground">NovaBank</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-2">
            {[
              { label: 'Dashboard', href: '/dashboard', icon: '📊' },
              { label: 'Transactions', href: '/transactions', icon: '📈' },
              { label: 'Transfer', href: '/transfer', icon: '💸' },
              { label: 'Settings', href: '/settings', icon: '⚙️' },
            ].map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  setLocation(item.href);
                  setSidebarOpen(false);
                }}
                className="w-full text-left px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-200"
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* User Info */}
          <div className="border-t border-white/10 pt-6 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{user?.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full justify-start gap-2 border-white/10 text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/10">
          <div className="flex items-center justify-between p-4 md:p-6">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-muted-foreground hover:text-foreground"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <button
              onClick={() => setLocation('/settings')}
              className="p-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-all"
            >
              <Settings className="w-6 h-6" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 md:p-6 space-y-6">
          {/* Balance Card */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Total Balance</p>
                <div className="flex items-baseline gap-3">
                  <span className="balance-display">
                    {showBalance ? `${currencySymbols[currency]}${convertedBalance}` : '••••••'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all"
              >
                {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>

            {/* Currency Toggle */}
            <div className="flex gap-2">
              {(['USD', 'EUR', 'GBP'] as const).map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currency === curr
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                      : 'bg-white/5 text-muted-foreground hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleQuickAction(action.id)}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:bg-white/8 hover:border-white/20 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  {action.id === 'send' && <Send className="w-6 h-6 text-white" />}
                  {action.id === 'deposit' && <Plus className="w-6 h-6 text-white" />}
                  {action.id === 'withdraw' && <Minus className="w-6 h-6 text-white" />}
                  {action.id === 'request' && <Share2 className="w-6 h-6 text-white" />}
                </div>
                <p className="text-sm font-semibold text-foreground text-left">{action.title}</p>
              </button>
            ))}
          </div>

          {/* Cards Section */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">Your Cards</h2>
            <div className="relative">
              {/* Card Display */}
              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8 min-h-56 flex flex-col justify-between overflow-hidden relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10">
                  <p className="text-muted-foreground text-sm mb-8">Card Number</p>
                  <p className="text-2xl font-mono text-foreground tracking-widest mb-8">
                    {mockCards[selectedCard].cardNumber}
                  </p>
                </div>

                <div className="relative z-10 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Card Holder</p>
                    <p className="text-lg font-semibold text-foreground">{mockCards[selectedCard].cardHolder}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground mb-1">Expires</p>
                    <p className="text-lg font-semibold text-foreground">{mockCards[selectedCard].expiryDate}</p>
                  </div>
                </div>
              </div>

              {/* Card Indicators */}
              <div className="flex gap-2 mt-4 justify-center">
                {mockCards.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedCard(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === selectedCard ? 'bg-cyan-400 w-8' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Recent Transactions</h2>
              <button
                onClick={() => setLocation('/transactions')}
                className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold flex items-center gap-1 transition-colors"
              >
                View All
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {recentTransactions.map((txn) => {
                const isCredit = txn.type === 'credit';
                const icon = isCredit ? TrendingUp : TrendingDown;
                const IconComponent = icon;

                return (
                  <div
                    key={txn.id}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/8 transition-all duration-200"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        isCredit ? 'bg-emerald-500/20' : 'bg-rose-500/20'
                      }`}>
                        <IconComponent className={`w-6 h-6 ${isCredit ? 'text-emerald-400' : 'text-rose-400'}`} />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{txn.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(txn.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p className={`font-bold text-lg ${isCredit ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isCredit ? '+' : '-'}${Math.abs(txn.amount).toFixed(2)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Spending Analytics */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-foreground mb-6">Spending by Category</h3>
            <div className="space-y-4">
              {mockSpendingAnalytics.byCategory.map((item) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{item.name}</span>
                    <span className="text-sm font-semibold text-muted-foreground">${item.value.toFixed(2)}</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
