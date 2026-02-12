"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Pencil } from "lucide-react";

interface EditTotalBudgetFormProps {
  totalBudget: number;
  setTotalBudget: (value: number) => void;
}

export function EditTotalBudgetForm({ totalBudget, setTotalBudget }: EditTotalBudgetFormProps) {
  const [open, setOpen] = React.useState(false);
  const { toast } = useToast();
  const [amount, setAmount] = React.useState(String(totalBudget));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newTotalBudget = parseFloat(amount);

    if (isNaN(newTotalBudget) || newTotalBudget < 0) {
      toast({
        variant: "destructive",
        title: "Invalid Amount",
        description: "Please enter a valid positive number for the budget.",
      });
      return;
    }

    setTotalBudget(newTotalBudget);
    
    toast({
      title: "Total Budget Updated (Mock)",
      description: `Your new monthly budget is now ${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(newTotalBudget)}. This is a mock action and will not be saved.`,
    });
    
    setOpen(false);
  }

  React.useEffect(() => {
    setAmount(String(totalBudget));
  }, [totalBudget, open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-6 w-auto p-1">
          <Pencil className="h-4 w-4" />
          <span className="sr-only">Edit Total Budget</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Total Budget</DialogTitle>
          <DialogDescription>
            Update your total monthly budget amount.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="total-budget-amount">Amount</Label>
            <Input 
              id="total-budget-amount" 
              type="number" 
              placeholder="2000.00" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              required 
            />
          </div>
          <DialogFooter>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
