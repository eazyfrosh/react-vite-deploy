import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockTransactions, mockSpendingAnalytics, categoryColors } from '@/lib/mockData';
import { ArrowLeft, Search, TrendingUp, TrendingDown, Calendar, Filter } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

/* Transaction History Page - Fintech Glassmorphism Design
   Features: Transaction list with filters, spending analytics charts */

type TransactionType = 'all' | 'credit' | 'debit';

export default function TransactionHistory() {
  const [, setLocation] = useLocation();
  const [filterType, setFilterType] = useState<TransactionType>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: '',
    end: '',
  });

  const filteredTransactions = useMemo(() => {
    return mockTransactions.filter(txn => {
      const matchesType = filterType === 'all' || txn.type === filterType;
      const matchesSearch = txn.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesDate = true;
      if (dateRange.start || dateRange.end) {
        const txnDate = new Date(txn.timestamp);
        if (dateRange.start) {
          matchesDate = matchesDate && txnDate >= new Date(dateRange.start);
        }
        if (dateRange.end) {
          matchesDate = matchesDate && txnDate <= new Date(dateRange.end);
        }
      }

      return matchesType && matchesSearch && matchesDate;
    });
  }, [filterType, searchTerm, dateRange]);

  const totalIncome = filteredTransactions
    .filter(t => t.type === 'credit')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = filteredTransactions
    .filter(t => t.type === 'debit')
    .reduce((sum, t) => sum + t.amount, 0);

  const categoryData = mockSpendingAnalytics.byCategory.map(cat => ({
    ...cat,
    fill: categoryColors[cat.name.toLowerCase()] || '#06B6D4',
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effect */}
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Income */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Total Income</p>
                <p className="text-2xl font-bold text-emerald-400">${totalIncome.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </div>

          {/* Total Expense */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Total Expense</p>
                <p className="text-2xl font-bold text-rose-400">${totalExpense.toFixed(2)}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-rose-500/20 flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-rose-400" />
              </div>
            </div>
          </div>

          {/* Net Balance */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Net Balance</p>
                <p className={`text-2xl font-bold ${totalIncome - totalExpense >= 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
                  ${(totalIncome - totalExpense).toFixed(2)}
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <Filter className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Trend Chart */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Monthly Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockSpendingAnalytics.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(26, 31, 58, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#F0F4F8' }}
                />
                <Legend />
                <Line type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981' }} />
                <Line type="monotone" dataKey="spent" stroke="#F43F5E" strokeWidth={2} dot={{ fill: '#F43F5E' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Spending by Category Pie Chart */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Spending by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} ${percentage}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(26, 31, 58, 0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#F0F4F8' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-foreground">Filters</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="space-y-2">
              <Label htmlFor="search" className="text-sm font-medium text-foreground">
                Search
              </Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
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
                onChange={(e) => setFilterType(e.target.value as TransactionType)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20 transition-all"
              >
                <option value="all">All Transactions</option>
                <option value="credit">Income</option>
                <option value="debit">Expense</option>
              </select>
            </div>

            {/* Start Date */}
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sm font-medium text-foreground">
                Start Date
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="startDate"
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                  className="pl-10 bg-white/5 border-white/10 text-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                />
              </div>
            </div>

            {/* End Date */}
            <div className="space-y-2">
              <Label htmlFor="endDate" className="text-sm font-medium text-foreground">
                End Date
              </Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="endDate"
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                  className="pl-10 bg-white/5 border-white/10 text-foreground focus:border-cyan-500/50 focus:ring-cyan-500/20"
                />
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          {(searchTerm || filterType !== 'all' || dateRange.start || dateRange.end) && (
            <Button
              onClick={() => {
                setSearchTerm('');
                setFilterType('all');
                setDateRange({ start: '', end: '' });
              }}
              variant="outline"
              className="border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/5"
            >
              Clear Filters
            </Button>
          )}
        </div>

        {/* Transactions List */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-foreground">Transactions ({filteredTransactions.length})</h3>

          {filteredTransactions.length > 0 ? (
            <div className="space-y-3">
              {filteredTransactions.map((txn) => {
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
                          {new Date(txn.timestamp).toLocaleDateString()} • {txn.category}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-lg ${isCredit ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isCredit ? '+' : '-'}${Math.abs(txn.amount).toFixed(2)}
                      </p>
                      <p className={`text-xs font-medium ${txn.status === 'completed' ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-12 text-center">
              <p className="text-muted-foreground">No transactions found matching your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
