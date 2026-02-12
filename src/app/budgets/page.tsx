"use client";

import React from 'react';
import { BudgetList } from '@/components/budgets/budget-list';
import { budgets } from '@/lib/data';

export default function BudgetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Budgets</h1>
          <p className="text-muted-foreground">
            Your monthly spending limits for each category.
          </p>
        </div>
      </div>
      
      <BudgetList budgets={budgets} />
    </div>
  );
}
