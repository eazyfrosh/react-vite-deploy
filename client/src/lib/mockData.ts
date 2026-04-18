/* Mock Data for NovaBank Dashboard
   Design: Fintech Glassmorphism - Dark theme with cyan accents
   All data is fictional and for demo purposes only */

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  accountNumber: string;
  routingNumber: string;
  joinDate: string;
  avatar?: string;
}

export interface Account {
  id: string;
  userId: string;
  type: 'checking' | 'savings';
  balance: number;
  currency: 'USD' | 'EUR' | 'GBP';
  accountNumber: string;
}

export interface Card {
  id: string;
  userId: string;
  type: 'virtual' | 'physical';
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
  isActive: boolean;
  cardColor: string;
  lastFour: string;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'credit' | 'debit';
  amount: number;
  currency: string;
  description: string;
  category: 'salary' | 'shopping' | 'food' | 'transport' | 'entertainment' | 'utilities' | 'transfer' | 'other';
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
  recipientName?: string;
  recipientAccount?: string;
}

export interface Transfer {
  id: string;
  userId: string;
  recipientName: string;
  recipientBank: string;
  recipientAccount: string;
  amount: number;
  currency: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
  reference: string;
}

/* Mock User Data */
export const mockUser: User = {
  id: 'user_001',
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  phone: '+1 (555) 123-4567',
  accountNumber: '9876543210',
  routingNumber: '021000021',
  joinDate: '2022-03-15',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
};

/* Mock Account Data */
export const mockAccounts: Account[] = [
  {
    id: 'acc_001',
    userId: 'user_001',
    type: 'checking',
    balance: 12847.50,
    currency: 'USD',
    accountNumber: '9876543210',
  },
  {
    id: 'acc_002',
    userId: 'user_001',
    type: 'savings',
    balance: 45230.00,
    currency: 'USD',
    accountNumber: '9876543211',
  },
];

/* Mock Card Data */
export const mockCards: Card[] = [
  {
    id: 'card_001',
    userId: 'user_001',
    type: 'virtual',
    cardNumber: '4532 1234 5678 9010',
    cardHolder: 'ALEX MORGAN',
    expiryDate: '12/26',
    cvv: '123',
    isActive: true,
    cardColor: 'from-cyan-500 to-blue-600',
    lastFour: '9010',
  },
  {
    id: 'card_002',
    userId: 'user_001',
    type: 'physical',
    cardNumber: '4532 1234 5678 9011',
    cardHolder: 'ALEX MORGAN',
    expiryDate: '08/27',
    cvv: '456',
    isActive: true,
    cardColor: 'from-purple-500 to-pink-600',
    lastFour: '9011',
  },
];

/* Mock Transaction Data */
export const mockTransactions: Transaction[] = [
  {
    id: 'txn_001',
    userId: 'user_001',
    type: 'credit',
    amount: 3500.00,
    currency: 'USD',
    description: 'Monthly Salary',
    category: 'salary',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
  },
  {
    id: 'txn_002',
    userId: 'user_001',
    type: 'debit',
    amount: 125.50,
    currency: 'USD',
    description: 'Starbucks Coffee',
    category: 'food',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
  },
  {
    id: 'txn_003',
    userId: 'user_001',
    type: 'debit',
    amount: 89.99,
    currency: 'USD',
    description: 'Amazon Purchase',
    category: 'shopping',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
  },
  {
    id: 'txn_004',
    userId: 'user_001',
    type: 'debit',
    amount: 45.00,
    currency: 'USD',
    description: 'Uber Ride',
    category: 'transport',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
  },
  {
    id: 'txn_005',
    userId: 'user_001',
    type: 'credit',
    amount: 200.00,
    currency: 'USD',
    description: 'Freelance Project Payment',
    category: 'salary',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
  },
  {
    id: 'txn_006',
    userId: 'user_001',
    type: 'debit',
    amount: 150.00,
    currency: 'USD',
    description: 'Netflix Subscription',
    category: 'entertainment',
    timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
  },
  {
    id: 'txn_007',
    userId: 'user_001',
    type: 'debit',
    amount: 75.00,
    currency: 'USD',
    description: 'Electricity Bill',
    category: 'utilities',
    timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
  },
  {
    id: 'txn_008',
    userId: 'user_001',
    type: 'debit',
    amount: 250.00,
    currency: 'USD',
    description: 'Gym Membership',
    category: 'entertainment',
    timestamp: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
  },
];

/* Mock Transfer History */
export const mockTransfers: Transfer[] = [
  {
    id: 'trf_001',
    userId: 'user_001',
    recipientName: 'Sarah Johnson',
    recipientBank: 'First National Bank',
    recipientAccount: '1234567890',
    amount: 500.00,
    currency: 'USD',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
    reference: 'TRF-20240403-001',
  },
  {
    id: 'trf_002',
    userId: 'user_001',
    recipientName: 'Michael Chen',
    recipientBank: 'Tech Credit Union',
    recipientAccount: '9876543210',
    amount: 250.00,
    currency: 'USD',
    timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'completed',
    reference: 'TRF-20240331-002',
  },
];

/* Authentication Mock */
export interface AuthCredentials {
  email: string;
  password: string;
  pin: string;
}

export const validCredentials: AuthCredentials = {
  email: 'demo@novabank.com',
  password: 'Demo123!',
  pin: '1234',
};

/* Spending Analytics Mock Data */
export const mockSpendingAnalytics = {
  byCategory: [
    { name: 'Shopping', value: 89.99, percentage: 28 },
    { name: 'Food', value: 125.50, percentage: 39 },
    { name: 'Transport', value: 45.00, percentage: 14 },
    { name: 'Entertainment', value: 400.00, percentage: 12 },
    { name: 'Utilities', value: 75.00, percentage: 7 },
  ],
  monthlyTrend: [
    { month: 'Jan', spent: 2100, income: 3500 },
    { month: 'Feb', spent: 1950, income: 3500 },
    { month: 'Mar', spent: 2350, income: 3700 },
    { month: 'Apr', spent: 735, income: 3500 },
  ],
};

/* Category Colors for Charts */
export const categoryColors: Record<string, string> = {
  salary: '#10B981',
  shopping: '#F59E0B',
  food: '#F43F5E',
  transport: '#06B6D4',
  entertainment: '#8B5CF6',
  utilities: '#EC4899',
  transfer: '#06B6D4',
  other: '#6B7280',
};

/* Quick Action Templates */
export const quickActions = [
  {
    id: 'send',
    title: 'Send Money',
    icon: 'Send',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'deposit',
    title: 'Deposit',
    icon: 'Plus',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'withdraw',
    title: 'Withdraw',
    icon: 'Minus',
    color: 'from-orange-500 to-red-600',
  },
  {
    id: 'request',
    title: 'Request Money',
    icon: 'Share2',
    color: 'from-purple-500 to-pink-600',
  },
];
