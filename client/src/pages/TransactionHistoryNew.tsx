import { useState, useMemo } from 'react';
import { useAccount } from '@/contexts/AccountContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Search, Filter, TrendingUp, TrendingDown, Calendar, DollarSign } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

/* Transaction History Page - Fintech Glassmorphism Design
   Features: Filtering, sorting, and spending analytics */

export default function TransactionHistory() {
  const { transactions, primaryAccount } = useAccount();
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'credit' | 'debit'>('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');

  /* Filter and sort transactions */
  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    /* Filter by type */
    if (filterType !== 'all') {
      filtered = filtered.filter((t) => t.type === filterType);
    }

    /* Filter by search term */
    if (searchTerm) {
      filtered = filtered.filter((t) =>
        t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.recipientName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    /* Filter by date range */
    if (dateRange.start) {
      const startDate = new Date(dateRange.start);
      filtered = filtered.filter((t) => new Date(t.timestamp) >= startDate);
    }
    if (dateRange.end) {
      const endDate = new Date(dateRange.end);
      endDate.setHours(23, 59, 59, 999);
      filtered = filtered.filter((t) => new Date(t.timestamp) <= endDate);
    }

    /* Sort */
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      } else {
        return b.amount - a.amount;
      }
    });

    return sorted;
  }, [transactions, filterType, searchTerm, dateRange, sortBy]);

  /* Calculate statistics */
  const stats = useMemo(() => {
    const totalDebits = filteredTransactions
      .filter((t) => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalCredits = filteredTransactions
      .filter((t) => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalDebits,
      totalCredits,
      netChange: totalCredits - totalDebits,
      count: filteredTransactions.length,
    };
  }, [filteredTransactions]);

  /* Prepare chart data */
  const categoryData = useMemo(() => {
    const categories: Record<string, number> = {};
    filteredTransactions
      .filter((t) => t.type === 'debit')
      .forEach((t) => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      });

    return Object.entries(categories).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value: parseFloat(value.toFixed(2)),
    }));
  }, [filteredTransactions]);

  const monthlyData = useMemo(() => {
    const months: Record<string, { spent: number; earned: number }> = {};

    filteredTransactions.forEach((t) => {
      const date = new Date(t.timestamp);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      if (!months[monthKey]) {
        months[monthKey] = { spent: 0, earned: 0 };
      }

      if (t.type === 'debit') {
        months[monthKey].spent += t.amount;
      } else {
        months[monthKey].earned += t.amount;
      }
    });

    return Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, data]) => ({
        month: new Date(month + '-01').toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        ...data,
      }));
  }, [filteredTransactions]);

  const colors = ['#06B6D4', '#F59E0B', '#F43F5E', '#8B5CF6', '#10B981', '#EC4899'];

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto p-4 md:p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLocation('/dashboard')}
            className="p-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-bold text-foreground">Transaction History</h1>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Total Spent</p>
            <p className="text-2xl font-bold text-rose-400">${stats.totalDebits.toFixed(2)}</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Total Earned</p>
            <p className="text-2xl font-bold text-emerald-400">${stats.totalCredits.toFixed(2)}</p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Net Change</p>
            <p className={`text-2xl font-bold ${stats.netChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              ${stats.netChange.toFixed(2)}
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Transactions</p>
            <p className="text-2xl font-bold text-cyan-400">{stats.count}</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Trend */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Monthly Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'rgba(255,255,255,0.7)' }}
                />
                <Legend />
                <Line type="monotone" dataKey="earned" stroke="#10B981" strokeWidth={2} />
                <Line type="monotone" dataKey="spent" stroke="#F43F5E" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Category Breakdown */}
          {categoryData.length > 0 && (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Spending by Category</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: $${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filters
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="space-y-2">
              <Label htmlFor="search" className="text-sm font-medium text-foreground">
                Search
              </Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                />
              </div>
            </div>

            {/* Type Filter */}
            <div className="space-y-2">
              <Label htmlFor="type" className="text-sm font-medium text-foreground">
                Type
              </Label>
              <select
                id="type"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
              >
                <option value="all">All Transactions</option>
                <option value="credit">Credits Only</option>
                <option value="debit">Debits Only</option>
              </select>
            </div>

            {/* Start Date */}
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sm font-medium text-foreground">
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                className="bg-white/5 border-white/10 text-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
              />
            </div>

            {/* End Date */}
            <div className="space-y-2">
              <Label htmlFor="endDate" className="text-sm font-medium text-foreground">
                End Date
              </Label>
              <Input
                id="endDate"
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                className="bg-white/5 border-white/10 text-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
              />
            </div>
          </div>

          {/* Sort Options */}
          <div className="flex gap-2">
            <Button
              onClick={() => setSortBy('date')}
              className={`flex-1 ${sortBy === 'date' ? 'bg-cyan-500 hover:bg-cyan-600' : 'bg-white/5 hover:bg-white/10 border border-white/10'} text-foreground`}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Sort by Date
            </Button>
            <Button
              onClick={() => setSortBy('amount')}
              className={`flex-1 ${sortBy === 'amount' ? 'bg-cyan-500 hover:bg-cyan-600' : 'bg-white/5 hover:bg-white/10 border border-white/10'} text-foreground`}
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Sort by Amount
            </Button>
          </div>
        </div>

        {/* Transactions List */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-foreground">
            Transactions ({filteredTransactions.length})
          </h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((txn) => (
                <div
                  key={txn.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        txn.type === 'credit' ? 'bg-emerald-500/20' : 'bg-rose-500/20'
                      }`}
                    >
                      {txn.type === 'credit' ? (
                        <TrendingUp className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <TrendingDown className="w-5 h-5 text-rose-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground truncate">{txn.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(txn.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-bold text-lg ${
                        txn.type === 'credit' ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {txn.type === 'credit' ? '+' : '-'}${txn.amount.toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground">{txn.status}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">No transactions found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
