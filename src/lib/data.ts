import type { Transaction, Budget, Category } from './types';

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

const spentByCategory = transactions.reduce((acc, t) => {
  if (t.category !== 'Uncategorized') {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
  }
  return acc;
}, {} as Record<Category, number>);

export const budgets: Budget[] = [
  { category: 'Groceries', limit: 400, spent: spentByCategory['Groceries'] || 0 },
  { category: 'Food', limit: 250, spent: spentByCategory['Food'] || 0 },
  { category: 'Transport', limit: 150, spent: spentByCategory['Transport'] || 0 },
  { category: 'Shopping', limit: 200, spent: spentByCategory['Shopping'] || 0 },
  { category: 'Entertainment', limit: 100, spent: spentByCategory['Entertainment'] || 0 },
  { category: 'Utilities', limit: 150, spent: spentByCategory['Utilities'] || 0 },
];

export const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
export const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
