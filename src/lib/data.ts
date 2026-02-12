import type { Transaction, Category, Budget, Goal } from './types';

export const transactions: Transaction[] = [
  {
    id: '1',
    date: new Date('2024-07-20'),
    description: 'Trader Joe\'s',
    amount: 85.4,
    category: 'Groceries',
  },
  {
    id: '2',
    date: new Date('2024-07-20'),
    description: 'Netflix Subscription',
    amount: 15.99,
    category: 'Entertainment',
  },
  {
    id: '3',
    date: new Date('2024-07-19'),
    description: 'Gas',
    amount: 45.0,
    category: 'Transport',
  },
  {
    id: '4',
    date: new Date('2024-07-18'),
    description: 'Dinner with friends',
    amount: 62.5,
    category: 'Food',
  },
  {
    id: '5',
    date: new Date('2024-07-18'),
    description: 'Amazon Purchase',
    amount: 120.0,
    category: 'Uncategorized',
  },
  {
    id: '6',
    date: new Date('2024-07-17'),
    description: 'Electric Bill',
    amount: 75.0,
    category: 'Utilities',
  },
  {
    id: '7',
    date: new Date('2024-07-16'),
    description: 'Zara',
    amount: 150.25,
    category: 'Shopping',
  },
];

export const budgets: Budget[] = [
    { id: '1', category: 'Groceries', limit: 400, spent: 85.4 },
    { id: '2', category: 'Food', limit: 200, spent: 62.5 },
    { id: '3', category: 'Transport', limit: 150, spent: 45.0 },
    { id: '4', category: 'Entertainment', limit: 100, spent: 15.99 },
    { id: '5', category: 'Utilities', limit: 150, spent: 75.0 },
    { id: '6', category: 'Shopping', limit: 300, spent: 150.25 },
    { id: '7', category: 'Other', limit: 100, spent: 0 },
];

export const goals: Goal[] = [
  {
    id: '1',
    name: 'Summer Vacation',
    targetAmount: 3000,
    currentAmount: 1200,
    targetDate: '2024-12-31',
    icon: 'Plane',
  },
  {
    id: '2',
    name: 'New Laptop',
    targetAmount: 2000,
    currentAmount: 1800,
    targetDate: '2024-09-30',
    icon: 'Laptop',
  },
  {
    id: '3',
    name: 'House Down Payment',
    targetAmount: 50000,
    currentAmount: 15000,
    targetDate: '2026-12-31',
    icon: 'Home',
  },
];

export const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
export const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
