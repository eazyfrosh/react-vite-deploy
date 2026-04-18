import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Transaction, Account } from '@/lib/mockData';
import { mockAccounts, mockTransactions } from '@/lib/mockData';

export interface DepositPayload {
  amount: number;
  description: string;
}

export interface WithdrawPayload {
  amount: number;
  description: string;
}

export interface TransferPayload {
  recipientName: string;
  recipientBank: string;
  recipientAccount: string;
  amount: number;
  description: string;
}

interface AccountContextType {
  accounts: Account[];
  transactions: Transaction[];
  primaryAccount: Account | null;
  isLoading: boolean;
  deposit: (payload: DepositPayload) => Promise<boolean>;
  withdraw: (payload: WithdrawPayload) => Promise<boolean>;
  transfer: (payload: TransferPayload) => Promise<boolean>;
  getBalance: () => number;
  getRecentTransactions: (limit?: number) => Transaction[];
  getTotalSpent: (days?: number) => number;
  getTotalEarned: (days?: number) => number;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  /* Initialize data from localStorage or mock data */
  useEffect(() => {
    const storedAccounts = localStorage.getItem('novabank_accounts');
    const storedTransactions = localStorage.getItem('novabank_transactions');

    if (storedAccounts && storedTransactions) {
      setAccounts(JSON.parse(storedAccounts));
      setTransactions(JSON.parse(storedTransactions));
    } else {
      setAccounts([...mockAccounts]);
      setTransactions([...mockTransactions]);
      localStorage.setItem('novabank_accounts', JSON.stringify(mockAccounts));
      localStorage.setItem('novabank_transactions', JSON.stringify(mockTransactions));
    }

    setIsLoading(false);
  }, []);

  /* Persist accounts and transactions to localStorage */
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('novabank_accounts', JSON.stringify(accounts));
      localStorage.setItem('novabank_transactions', JSON.stringify(transactions));
    }
  }, [accounts, transactions, isLoading]);

  const getBalance = useCallback((): number => {
    if (accounts.length === 0) return 0;
    return accounts[0].balance;
  }, [accounts]);

  const getRecentTransactions = useCallback((limit: number = 5): Transaction[] => {
    return [...transactions]
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }, [transactions]);

  const getTotalSpent = useCallback((days: number = 30): number => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return transactions
      .filter(
        (t) =>
          t.type === 'debit' &&
          new Date(t.timestamp) >= cutoffDate &&
          t.status === 'completed'
      )
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const getTotalEarned = useCallback((days: number = 30): number => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return transactions
      .filter(
        (t) =>
          t.type === 'credit' &&
          new Date(t.timestamp) >= cutoffDate &&
          t.status === 'completed'
      )
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const deposit = async (payload: DepositPayload): Promise<boolean> => {
    setIsLoading(true);

    /* Simulate API call */
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      /* Update account balance */
      const updatedAccounts = accounts.map((acc) =>
        acc.id === accounts[0].id
          ? { ...acc, balance: acc.balance + payload.amount }
          : acc
      );

      /* Create transaction record */
      const newTransaction: Transaction = {
        id: `txn_${Date.now()}`,
        userId: 'user_001',
        type: 'credit',
        amount: payload.amount,
        currency: 'USD',
        description: payload.description || 'Deposit',
        category: 'other',
        timestamp: new Date().toISOString(),
        status: 'completed',
      };

      setAccounts(updatedAccounts);
      setTransactions([newTransaction, ...transactions]);
      setIsLoading(false);
      return true;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const withdraw = async (payload: WithdrawPayload): Promise<boolean> => {
    setIsLoading(true);

    /* Simulate API call */
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      const primaryAccount = accounts[0];

      /* Check if sufficient balance */
      if (primaryAccount.balance < payload.amount) {
        setIsLoading(false);
        return false;
      }

      /* Update account balance */
      const updatedAccounts = accounts.map((acc) =>
        acc.id === primaryAccount.id
          ? { ...acc, balance: acc.balance - payload.amount }
          : acc
      );

      /* Create transaction record */
      const newTransaction: Transaction = {
        id: `txn_${Date.now()}`,
        userId: 'user_001',
        type: 'debit',
        amount: payload.amount,
        currency: 'USD',
        description: payload.description || 'Withdrawal',
        category: 'other',
        timestamp: new Date().toISOString(),
        status: 'completed',
      };

      setAccounts(updatedAccounts);
      setTransactions([newTransaction, ...transactions]);
      setIsLoading(false);
      return true;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const transfer = async (payload: TransferPayload): Promise<boolean> => {
    setIsLoading(true);

    /* Simulate API call */
    await new Promise((resolve) => setTimeout(resolve, 2000));

    try {
      const primaryAccount = accounts[0];

      /* Check if sufficient balance */
      if (primaryAccount.balance < payload.amount) {
        setIsLoading(false);
        return false;
      }

      /* Update account balance */
      const updatedAccounts = accounts.map((acc) =>
        acc.id === primaryAccount.id
          ? { ...acc, balance: acc.balance - payload.amount }
          : acc
      );

      /* Create transaction record */
      const newTransaction: Transaction = {
        id: `txn_${Date.now()}`,
        userId: 'user_001',
        type: 'debit',
        amount: payload.amount,
        currency: 'USD',
        description: `Transfer to ${payload.recipientName}`,
        category: 'transfer',
        timestamp: new Date().toISOString(),
        status: 'completed',
        recipientName: payload.recipientName,
        recipientAccount: payload.recipientAccount,
      };

      setAccounts(updatedAccounts);
      setTransactions([newTransaction, ...transactions]);
      setIsLoading(false);
      return true;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const primaryAccount = accounts.length > 0 ? accounts[0] : null;

  return (
    <AccountContext.Provider
      value={{
        accounts,
        transactions,
        primaryAccount,
        isLoading,
        deposit,
        withdraw,
        transfer,
        getBalance,
        getRecentTransactions,
        getTotalSpent,
        getTotalEarned,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const context = useContext(AccountContext);
  if (context === undefined) {
    throw new Error('useAccount must be used within AccountProvider');
  }
  return context;
}
