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
  date: string;
  description: string;
  amount: number;
  category: Category;
  notes?: string;
};

export type Budget = {
  id: string;
  category: Category;
  limit: number;
  spent: number;
};

export type Goal = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  icon: keyof typeof import('lucide-react');
};
