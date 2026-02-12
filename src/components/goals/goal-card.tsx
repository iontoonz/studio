"use client";

import type { Goal } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';
import React from 'react';

interface GoalCardProps {
  goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
  const { name, currentAmount, targetAmount, targetDate, icon } = goal;
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const progress = (currentAmount / targetAmount) * 100;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const GoalIcon = Icons[icon as keyof typeof Icons] || Icons.HelpCircle;

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between pb-4">
        <CardTitle className="text-lg font-semibold">{name}</CardTitle>
        <GoalIcon className="h-6 w-6 text-muted-foreground" />
      </CardHeader>
      <CardContent className="space-y-2">
        <Progress value={progress} />
        <div className="flex justify-between text-sm font-medium">
          <span>{formatCurrency(currentAmount)}</span>
          <span className="text-muted-foreground">{formatCurrency(targetAmount)}</span>
        </div>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">
          Target: {isClient ? format(new Date(targetDate), "PPP") : ''}
        </p>
      </CardFooter>
    </Card>
  );
}
