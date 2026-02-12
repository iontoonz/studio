"use client";

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import type { Budget } from "@/lib/types";
import { CategoryIcon } from '@/components/icons/category-icon';
import { Progress } from '@/components/ui/progress';

interface BudgetListProps {
    budgets: Budget[];
}

export function BudgetList({ budgets }: BudgetListProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };
  
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category</TableHead>
              <TableHead>Limit</TableHead>
              <TableHead>Spent</TableHead>
              <TableHead>Remaining</TableHead>
              <TableHead className="w-[200px]">Progress</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {budgets.map((budget) => {
                const remaining = budget.limit - budget.spent;
                const progress = (budget.spent / budget.limit) * 100;
              return (
              <TableRow key={budget.id}>
                <TableCell className="font-medium flex items-center gap-2">
                    <CategoryIcon category={budget.category} />
                    {budget.category}
                </TableCell>
                <TableCell>{formatCurrency(budget.limit)}</TableCell>
                <TableCell>{formatCurrency(budget.spent)}</TableCell>
                <TableCell className={remaining < 0 ? 'text-destructive' : ''}>
                    {formatCurrency(remaining)}
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <Progress value={progress} className="h-2" />
                        <span className="text-xs text-muted-foreground">{Math.round(progress)}%</span>
                    </div>
                </TableCell>
              </TableRow>
            )})}
            {budgets.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No budgets created yet.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
