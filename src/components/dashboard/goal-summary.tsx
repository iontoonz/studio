"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import * as Icons from 'lucide-react';
import type { Goal } from "@/lib/types";
import Link from "next/link";
import { Button } from "../ui/button";
import { goals } from "@/lib/data";

export default function GoalSummary() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Goal Progress</CardTitle>
        <Button variant="ghost" size="sm" asChild>
            <Link href="/goals">View All</Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.length === 0 && (
             <div className="text-center text-muted-foreground">
                <p>No goals found.</p>
                <Button variant="link" asChild>
                    <Link href="/goals">Create one now</Link>
                </Button>
            </div>
        )}
        {goals.slice(0, 3).map((goal) => {
          const { name, currentAmount, targetAmount, icon } = goal;
          const percentage = Math.min((currentAmount / targetAmount) * 100, 100);
          const GoalIcon = Icons[icon as keyof typeof Icons] || Icons.HelpCircle;

          return (
            <div key={goal.id} className="space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <GoalIcon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{name}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                    {formatCurrency(currentAmount)} / {formatCurrency(targetAmount)}
                </span>
              </div>
              <Progress value={percentage} />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
