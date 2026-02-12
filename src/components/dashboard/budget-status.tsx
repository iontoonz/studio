"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "../icons/category-icon";
import { AlertCircle, Loader2 } from "lucide-react";
import { useUser } from "@/firebase/auth/use-user";
import { useCollection } from "@/firebase/firestore/use-collection";
import type { Budget } from "@/lib/types";
import { collection, query, Firestore } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import React from "react";
import Link from "next/link";
import { Button } from "../ui/button";

const BudgetsCollection = (db: Firestore, userId: string) => {
    return query(collection(db, `users/${userId}/budgets`));
}

export default function BudgetStatus() {
  const { user, isLoading: isUserLoading } = useUser();
  const db = useFirestore();

  const budgetsQuery = React.useMemo(() => {
    if (!db || !user) return null;
    return BudgetsCollection(db, user.uid);
  }, [db, user]);

  const { data: budgets, isLoading: isBudgetsLoading } = useCollection<Budget>(budgetsQuery);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const isLoading = isUserLoading || isBudgetsLoading;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading && <div className="flex justify-center items-center"><Loader2 className="h-6 w-6 animate-spin" /></div>}
        {!isLoading && (!budgets || budgets.length === 0) && (
             <div className="text-center text-muted-foreground">
                <p>No budgets found.</p>
                <Button variant="link" asChild>
                    <Link href="/budgets">Create one now</Link>
                </Button>
            </div>
        )}
        {!isLoading && budgets && budgets.map((budget) => {
          const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
          const isOverBudget = budget.spent > budget.limit;
          const isApproachingLimit = percentage > 80 && !isOverBudget;

          return (
            <div key={budget.id} className="space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <CategoryIcon category={budget.category} className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{budget.category}</span>
                </div>
                <div className="flex items-center gap-2">
                {isApproachingLimit && !isOverBudget && (
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                  )}
                  {isOverBudget && (
                    <AlertCircle className="h-4 w-4 text-destructive" />
                  )}
                  <span className={cn("text-sm", isOverBudget ? 'text-destructive font-semibold' : 'text-muted-foreground')}>
                    {formatCurrency(budget.spent)} / {formatCurrency(budget.limit)}
                  </span>
                </div>
              </div>
              <Progress 
                value={percentage} 
                className={cn(
                  isApproachingLimit && '[&>div]:bg-yellow-500', 
                  isOverBudget && '[&>div]:bg-destructive'
                )}
              />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
