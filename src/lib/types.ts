import type { LucideIcon } from 'lucide-react';

export type Category =
  | 'Groceries'
  | 'Transport'
  | 'Entertainment'
  | 'Housing'
  | 'Utilities'
  | 'Food'
  | 'Shopping'
  | 'Other'
  | 'Uncategorized';

export const categories: Category[] = [
  'Groceries',
  'Transport',
  'Entertainment',
  'Housing',
  'Utilities',
  'Food',
  'Shopping',
  'Other',
];

export type Transaction = {
  id: string;
  date: Date;
  description: string;
  amount: number;
  category: Category;
  notes?: string;
};

export type Budget = {
  category: Category;
  limit: number;
  spent: number;
};
