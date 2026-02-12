"use client";

import React from 'react';
import { GoalList } from '@/components/goals/goal-list';
import { goals } from '@/lib/data';
import { AddGoalForm } from '@/components/goals/add-goal-form';

export default function GoalsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Financial Goals</h1>
          <p className="text-muted-foreground">
            Track your progress towards your savings goals.
          </p>
        </div>
        <AddGoalForm />
      </div>
      
      <GoalList goals={goals} />
    </div>
  );
}
