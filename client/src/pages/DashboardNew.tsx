import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAccount } from '@/contexts/AccountContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Menu, X, Eye, EyeOff, Send, Plus, Minus, LogOut, Settings, TrendingUp, TrendingDown, Loader2, CheckCircle, Download } from 'lucide-react';
import { TransferSuccessModal } from '@/components/TransferSuccessModal';
import { ThemeToggle } from '@/components/ThemeToggle';
import { generateBankStatement } from '@/lib/statementGenerator';
import { toast } from 'sonner';

/* Dashboard - Main banking interface with dynamic balance and transactions */

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { primaryAccount, transactions, deposit, withdraw, transfer, getRecentTransactions, getTotalSpent, getTotalEarned } = useAccount();
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'GBP'>('USD');
  const [selectedCard, setSelectedCard] = useState(0);
  
  /* Modal states */
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  
  /* Form states */
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [transferForm, setTransferForm] = useState({
    recipientName: '',
    recipientBank: '',
    recipientAccount: '',
    amount: '',
  });
  const [showTransferConfirm, setShowTransferConfirm] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [operationSuccess, setOperationSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showTransferSuccess, setShowTransferSuccess] = useState(false);
  const [lastTransfer, setLastTransfer] = useState<any>(null);

  const exchangeRates = { USD: 1, EUR: 0.92, GBP: 0.79 };
  const currencySymbols = { USD: '$', EUR: '€', GBP: '£' };

  const balance = primaryAccount?.balance || 0;
  const convertedBalance = (balance * exchangeRates[currency]).toFixed(2);
  const recentTransactions = getRecentTransactions(5);
  const totalSpent = getTotalSpent(30);
  const totalEarned = getTotalEarned(30);

  const handleDeposit = async () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    setIsProcessing(true);
    const success = await deposit({
      amount: parseFloat(depositAmount),
      description: 'Deposit',
    });

    if (success) {
      setSuccessMessage(`Successfully deposited ${currencySymbols[currency]}${depositAmount}`);
      setOperationSuccess(true);
      setDepositAmount('');
      setTimeout(() => {
        setShowDepositModal(false);
        setOperationSuccess(false);
      }, 2000);
    } else {
      toast.error('Deposit failed. Please try again.');
    }
    setIsProcessing(false);
  };

  const handleWithdraw = async () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    if (parseFloat(withdrawAmount) > balance) {
      toast.error('Insufficient balance');
      return;
    }

    setIsProcessing(true);
    const success = await withdraw({
      amount: parseFloat(withdrawAmount),
      description: 'Withdrawal',
    });

    if (success) {
      setSuccessMessage(`Successfully withdrew ${currencySymbols[currency]}${withdrawAmount}`);
      setOperationSuccess(true);
      setWithdrawAmount('');
      setTimeout(() => {
        setShowWithdrawModal(false);
        setOperationSuccess(false);
      }, 2000);
    } else {
      toast.error('Withdrawal failed. Please try again.');
    }
    setIsProcessing(false);
  };

  const handleTransferSubmit = async () => {
    if (!transferForm.recipientName || !transferForm.recipientBank || !transferForm.recipientAccount || !transferForm.amount) {
      toast.error('Please fill in all fields');
      return;
    }

    if (parseFloat(transferForm.amount) > balance) {
      toast.error('Insufficient balance');
      return;
    }

    setIsProcessing(true);
    const success = await transfer({
      recipientName: transferForm.recipientName,
      recipientBank: transferForm.recipientBank,
      recipientAccount: transferForm.recipientAccount,
      amount: parseFloat(transferForm.amount),
      description: `Transfer to ${transferForm.recipientName}`,
    });

    if (success) {
      const referenceNumber = `TRF-${Date.now().toString().slice(-8)}`;
      setLastTransfer({
        recipientName: transferForm.recipientName,
        recipientBank: transferForm.recipientBank,
        recipientAccount: transferForm.recipientAccount,
        amount: parseFloat(transferForm.amount),
        referenceNumber,
        timestamp: new Date(),
      });
      setShowTransferModal(false);
      setShowTransferConfirm(false);
      setShowTransferSuccess(true);
      setTransferForm({ recipientName: '', recipientBank: '', recipientAccount: '', amount: '' });
    } else {
      toast.error('Transfer failed. Please try again.');
    }
    setIsProcessing(false);
  };

  const handleDownloadStatement = () => {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    generateBankStatement({
      userName: user?.name || 'User',
      accountNumber: primaryAccount?.accountNumber || '0000000000',
      routingNumber: '021000021',
      openingBalance: balance + getTotalSpent(30) - getTotalEarned(30),
      closingBalance: balance,
      transactions: transactions.filter(
        (t) => new Date(t.timestamp) >= thirtyDaysAgo
      ),
      startDate: thirtyDaysAgo,
      endDate: new Date(),
      currency: currency,
    });
    toast.success('Statement downloaded successfully');
  };

  const handleLogout = () => {
    logout();
    setLocation('/');
    toast.success('Logged out successfully');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:relative`}>
        <div className="p-6 space-y-8">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold">NB</span>
              </div>
              <span className="font-bold text-lg text-foreground">NovaBank</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="md:hidden">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* User Profile */}
          <div className="bg-white/5 rounded-xl p-4 space-y-3">
            <img src={user?.avatar} alt={user?.name} className="w-12 h-12 rounded-full border-2 border-cyan-500/30" />
            <div>
              <p className="font-semibold text-foreground">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            {[
              { label: 'Dashboard', href: '/dashboard', icon: '📊' },
              { label: 'Transactions', href: '/transactions', icon: '📈' },
              { label: 'Settings', href: '/settings', icon: '⚙️' },
            ].map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  setLocation(item.href);
                  setSidebarOpen(false);
                }}
                className="w-full text-left px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all"
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Theme Toggle - Mobile */}
          <div className="md:hidden pt-2 border-t border-white/10">
            <ThemeToggle />
          </div>

          {/* Logout */}
          <Button
            onClick={handleLogout}
            className="w-full justify-start gap-2 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-400 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex items-center justify-between">
            {/* Left Section: Mobile Menu + Title */}
            <div className="flex items-center gap-4 flex-1">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div className="hidden md:flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">NB</span>
                </div>
                <h1 className="text-xl font-bold text-foreground">NovaBank</h1>
              </div>
            </div>

            {/* Center Section: Page Title */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
              <h2 className="text-lg font-semibold text-foreground">Dashboard</h2>
            </div>

            {/* Right Section: Controls */}
            <div className="flex items-center gap-4">
              {/* Currency Selector */}
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as any)}
                className="hidden sm:block px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-foreground text-sm hover:border-white/20 transition-colors cursor-pointer"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>

              {/* Divider */}
              <div className="hidden sm:block w-px h-6 bg-white/10" />

              {/* Theme Toggle */}
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>

              {/* User Menu Icon */}
              <button className="p-2 rounded-lg hover:bg-white/5 transition-colors text-muted-foreground hover:text-foreground">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
          {/* Balance Card */}
          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-6 transition-all duration-300 hover:border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Balance</p>
                <div className="flex items-center gap-3 mt-2">
                  <h2 className="text-5xl font-bold text-foreground transition-all duration-300 tabular-nums">
                    {showBalance ? `${currencySymbols[currency]}${convertedBalance}` : '••••••'}
                  </h2>
                  <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="p-2 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-110"
                  >
                    {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div className="text-right space-y-2">
                <div className="flex items-center gap-2 text-emerald-400">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-sm font-semibold">${totalEarned.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-2 text-rose-400">
                  <TrendingDown className="w-5 h-5" />
                  <span className="text-sm font-semibold">${totalSpent.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              onClick={() => setShowTransferModal(true)}
              className="h-24 bg-gradient-to-br from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30"
            >
              <Send className="w-6 h-6" />
              <span>Send Money</span>
            </Button>
            <Button
              onClick={() => setShowDepositModal(true)}
              className="h-24 bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/30"
            >
              <Plus className="w-6 h-6" />
              <span>Deposit</span>
            </Button>
            <Button
              onClick={() => setShowWithdrawModal(true)}
              className="h-24 bg-gradient-to-br from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30"
            >
              <Minus className="w-6 h-6" />
              <span>Withdraw</span>
            </Button>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-foreground">Recent Transactions</h3>
              <Button
                onClick={handleDownloadStatement}
                size="sm"
                className="bg-white/10 hover:bg-white/20 border border-white/10 text-foreground transition-all hidden sm:inline-flex"
              >
                <Download className="w-4 h-4 mr-2" />
                Statement
              </Button>
            </div>
            <div className="space-y-3">
              {recentTransactions.length > 0 ? (
                recentTransactions.map((txn) => (
                  <div key={txn.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${txn.type === 'credit' ? 'bg-emerald-500/20' : 'bg-rose-500/20'}`}>
                        {txn.type === 'credit' ? (
                          <TrendingUp className={`w-5 h-5 ${txn.type === 'credit' ? 'text-emerald-400' : 'text-rose-400'}`} />
                        ) : (
                          <TrendingDown className="w-5 h-5 text-rose-400" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{txn.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(txn.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span className={`font-bold ${txn.type === 'credit' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {txn.type === 'credit' ? '+' : '-'}${txn.amount.toFixed(2)}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">No transactions yet</p>
              )}
            </div>
            <Button
              onClick={() => setLocation('/transactions')}
              variant="outline"
              className="w-full border-white/10 text-foreground hover:bg-white/5"
            >
              View All Transactions
            </Button>
          </div>
        </div>
      </div>

      {/* Deposit Modal */}
      <Dialog open={showDepositModal} onOpenChange={setShowDepositModal}>
        <DialogContent className="bg-card border-white/10 max-w-md">
          {!operationSuccess ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-foreground">Deposit Funds</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Enter the amount you want to deposit
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="depositAmount" className="text-sm font-medium text-foreground">
                    Amount ({currencySymbols[currency]})
                  </Label>
                  <Input
                    id="depositAmount"
                    type="number"
                    placeholder="0.00"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowDepositModal(false)}
                    variant="outline"
                    className="flex-1 border-white/10 text-foreground hover:bg-white/5"
                    disabled={isProcessing}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleDeposit}
                    disabled={isProcessing}
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      'Deposit'
                    )}
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center space-y-4 py-8">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
              </div>
              <p className="text-lg font-bold text-foreground">{successMessage}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Withdraw Modal */}
      <Dialog open={showWithdrawModal} onOpenChange={setShowWithdrawModal}>
        <DialogContent className="bg-card border-white/10 max-w-md">
          {!operationSuccess ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-foreground">Withdraw Funds</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Enter the amount you want to withdraw
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="withdrawAmount" className="text-sm font-medium text-foreground">
                    Amount ({currencySymbols[currency]})
                  </Label>
                  <Input
                    id="withdrawAmount"
                    type="number"
                    placeholder="0.00"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowWithdrawModal(false)}
                    variant="outline"
                    className="flex-1 border-white/10 text-foreground hover:bg-white/5"
                    disabled={isProcessing}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleWithdraw}
                    disabled={isProcessing}
                    className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      'Withdraw'
                    )}
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center space-y-4 py-8">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
              </div>
              <p className="text-lg font-bold text-foreground">{successMessage}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Transfer Success Modal */}
      {lastTransfer && (
        <TransferSuccessModal
          open={showTransferSuccess}
          onOpenChange={setShowTransferSuccess}
          recipientName={lastTransfer.recipientName}
          recipientBank={lastTransfer.recipientBank}
          recipientAccount={lastTransfer.recipientAccount}
          amount={lastTransfer.amount}
          currency={currency}
          timestamp={lastTransfer.timestamp}
          referenceNumber={lastTransfer.referenceNumber}
          onDone={() => {
            setShowTransferSuccess(false);
          }}
        />
      )}

      {/* Transfer Modal */}
      <Dialog open={showTransferModal} onOpenChange={setShowTransferModal}>
        <DialogContent className="bg-card border-white/10 max-w-md">
          {!showTransferConfirm ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-foreground">Send Money</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Enter recipient details and amount
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="recipientName" className="text-sm font-medium text-foreground">
                    Recipient Name
                  </Label>
                  <Input
                    id="recipientName"
                    placeholder="John Doe"
                    value={transferForm.recipientName}
                    onChange={(e) => setTransferForm(prev => ({ ...prev, recipientName: e.target.value }))}
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recipientBank" className="text-sm font-medium text-foreground">
                    Bank Name
                  </Label>
                  <Input
                    id="recipientBank"
                    placeholder="First National Bank"
                    value={transferForm.recipientBank}
                    onChange={(e) => setTransferForm(prev => ({ ...prev, recipientBank: e.target.value }))}
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="recipientAccount" className="text-sm font-medium text-foreground">
                    Account Number
                  </Label>
                  <Input
                    id="recipientAccount"
                    placeholder="1234567890"
                    value={transferForm.recipientAccount}
                    onChange={(e) => setTransferForm(prev => ({ ...prev, recipientAccount: e.target.value }))}
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="transferAmount" className="text-sm font-medium text-foreground">
                    Amount ({currencySymbols[currency]})
                  </Label>
                  <Input
                    id="transferAmount"
                    type="number"
                    placeholder="0.00"
                    value={transferForm.amount}
                    onChange={(e) => setTransferForm(prev => ({ ...prev, amount: e.target.value }))}
                    className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowTransferModal(false)}
                    variant="outline"
                    className="flex-1 border-white/10 text-foreground hover:bg-white/5"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => setShowTransferConfirm(true)}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                  >
                    Review
                  </Button>
                </div>
              </div>
            </>
          ) : !operationSuccess ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-foreground">Confirm Transfer</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="bg-white/5 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Recipient:</span>
                    <span className="text-foreground font-semibold">{transferForm.recipientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bank:</span>
                    <span className="text-foreground font-semibold">{transferForm.recipientBank}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="text-foreground font-semibold">{currencySymbols[currency]}{transferForm.amount}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => setShowTransferConfirm(false)}
                    variant="outline"
                    className="flex-1 border-white/10 text-foreground hover:bg-white/5"
                    disabled={isProcessing}
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleTransferSubmit}
                    disabled={isProcessing}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      'Confirm'
                    )}
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center space-y-4 py-8">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
              </div>
              <p className="text-lg font-bold text-foreground">{successMessage}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
