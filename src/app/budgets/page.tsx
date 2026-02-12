"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { useUser } from '@/firebase/auth/use-user';
import { BudgetList } from '@/components/budgets/budget-list';
import { BudgetForm } from '@/components/budgets/budget-form';
import { useFirestore } from '@/firebase';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query } from 'firebase/firestore';
import type { Budget } from '@/lib/types';
import { useRouter } from 'next/navigation';

export default function BudgetsPage() {
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const { user, isLoading: isUserLoading } = useUser();
  const router = useRouter();
  const db = useFirestore();
  
  const budgetsQuery = React.useMemo(() => {
    if (!user || !db) return null;
    return query(collection(db, `users/${user.uid}/budgets`));
  }, [user, db]);

  const { data: budgets, isLoading: isBudgetsLoading } = useCollection<Budget>(budgetsQuery);
  
  React.useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
      return <div>Loading...</div>; // Or a proper skeleton loader
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Budgets</h1>
          <p className="text-muted-foreground">
            Manage your monthly spending limits for each category.
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <PlusCircle className="mr-2" />
          Add Budget
        </Button>
      </div>
      
      <BudgetList budgets={budgets || []} isLoading={isBudgetsLoading} />

      <BudgetForm
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
      />
    </div>
  );
}
