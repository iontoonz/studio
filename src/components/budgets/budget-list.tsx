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
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Trash2, Edit, Loader2 } from "lucide-react";
import type { Budget } from "@/lib/types";
import { CategoryIcon } from '@/components/icons/category-icon';
import { Progress } from '@/components/ui/progress';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useFirestore } from '@/firebase';
import { useUser } from '@/firebase/auth/use-user';
import { deleteDoc, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { BudgetForm } from './budget-form';

interface BudgetListProps {
    budgets: Budget[];
    isLoading: boolean;
}

export function BudgetList({ budgets, isLoading }: BudgetListProps) {
  const [editingBudget, setEditingBudget] = React.useState<Budget | null>(null);
  const db = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };
  
  const handleDelete = async (budgetId: string) => {
    if (!user || !db) return;
    try {
        await deleteDoc(doc(db, `users/${user.uid}/budgets`, budgetId));
        toast({ title: 'Budget deleted successfully' });
    } catch (error) {
        toast({ variant: 'destructive', title: 'Error deleting budget' });
    }
  }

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
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
                <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                        <Loader2 className="mx-auto h-6 w-6 animate-spin" />
                    </TableCell>
                </TableRow>
            )}
            {!isLoading && budgets.map((budget) => {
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
                <TableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setEditingBudget(budget)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(budget.id)}>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </TableCell>
              </TableRow>
            )})}
            {!isLoading && budgets.length === 0 && (
                <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                        No budgets created yet.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
      {editingBudget && (
        <BudgetForm
            isOpen={!!editingBudget}
            onOpenChange={(isOpen) => !isOpen && setEditingBudget(null)}
            budget={editingBudget}
        />
      )}
    </Card>
  );
}
