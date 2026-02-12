"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { categories } from "@/lib/types";
import type { Budget } from "@/lib/types";
import { useUser } from "@/firebase/auth/use-user";
import { useFirestore } from "@/firebase";
import { collection, addDoc, updateDoc, doc, serverTimestamp } from "firebase/firestore";

const budgetFormSchema = z.object({
  category: z.string().min(1, "Category is required"),
  limit: z.coerce.number().positive("Limit must be a positive number"),
});

type BudgetFormValues = z.infer<typeof budgetFormSchema>;

interface BudgetFormProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  budget?: Budget | null;
}

export function BudgetForm({ isOpen, onOpenChange, budget }: BudgetFormProps) {
  const { toast } = useToast();
  const { user } = useUser();
  const db = useFirestore();

  const form = useForm<BudgetFormValues>({
    resolver: zodResolver(budgetFormSchema),
    defaultValues: {
      category: budget?.category || "",
      limit: budget?.limit || undefined,
    },
  });

  React.useEffect(() => {
    if (budget) {
      form.reset({
        category: budget.category,
        limit: budget.limit,
      });
    } else {
      form.reset({
        category: "",
        limit: undefined,
      });
    }
  }, [budget, form]);

  async function onSubmit(data: BudgetFormValues) {
    if (!user || !db) {
        toast({ variant: 'destructive', title: 'You must be logged in' });
        return;
    }
    
    try {
        if (budget) {
            // Update existing budget
            const budgetRef = doc(db, `users/${user.uid}/budgets`, budget.id);
            await updateDoc(budgetRef, data);
            toast({ title: "Budget Updated", description: `Budget for ${data.category} updated.` });
        } else {
            // Add new budget
            const budgetsCol = collection(db, `users/${user.uid}/budgets`);
            await addDoc(budgetsCol, {
                ...data,
                spent: 0, // Initialize spent to 0 for new budgets
            });
            toast({ title: "Budget Added", description: `Budget for ${data.category} created.` });
        }
        form.reset();
        onOpenChange(false);
    } catch(e: any) {
        toast({ variant: 'destructive', title: 'Something went wrong', description: e.message });
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{budget ? "Edit Budget" : "Add New Budget"}</DialogTitle>
          <DialogDescription>
            {budget ? "Update the details for your budget." : "Set a spending limit for a category."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!!budget}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="limit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Monthly Limit</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="0.00" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
