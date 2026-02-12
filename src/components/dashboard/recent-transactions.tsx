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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { transactions as initialTransactions } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Wand2, X } from "lucide-react";
import type { Category, Transaction } from "@/lib/types";
import { CategoryIcon } from '../icons/category-icon';
import { format } from 'date-fns';
import { categorizeTransaction } from '@/ai/flows/categorize-transaction-flow';
import { useToast } from '@/hooks/use-toast';

type Suggestion = {
  transactionId: string;
  category: Category;
};

export default function RecentTransactions() {
  const [transactions, setTransactions] = React.useState<Transaction[]>(initialTransactions);
  const [suggestion, setSuggestion] = React.useState<Suggestion | null>(null);
  const [isSuggesting, setIsSuggesting] = React.useState<string | null>(null);
  const [isClient, setIsClient] = React.useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const handleSuggest = async (transaction: Transaction) => {
    setIsSuggesting(transaction.id);
    try {
      const result = await categorizeTransaction({ description: transaction.description });
      setSuggestion({ transactionId: transaction.id, category: result.category });
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Suggestion Failed",
        description: "Could not get a category suggestion. Please try again.",
      });
    } finally {
      setIsSuggesting(null);
    }
  };

  const handleAccept = (transactionId: string, category: Category) => {
    setTransactions(prev =>
      prev.map(t => (t.id === transactionId ? { ...t, category } : t))
    );
    setSuggestion(null);
  };

  const handleDecline = () => {
    setSuggestion(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="font-medium">{transaction.description}</TableCell>
                <TableCell>
                  {transaction.category === 'Uncategorized' && suggestion?.transactionId !== transaction.id ? (
                    <Button variant="outline" size="sm" onClick={() => handleSuggest(transaction)} disabled={!!isSuggesting}>
                      <Wand2 className={`mr-2 h-4 w-4 ${isSuggesting === transaction.id ? 'animate-spin' : ''}`} />
                      {isSuggesting === transaction.id ? 'Thinking...' : 'Suggest'}
                    </Button>
                  ) : suggestion && suggestion.transactionId === transaction.id ? (
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="border-accent text-accent-foreground">{suggestion.category}</Badge>
                      <Button size="icon" variant="ghost" className="h-6 w-6 text-green-600" onClick={() => handleAccept(transaction.id, suggestion.category)}><Check className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={handleDecline}><X className="h-4 w-4" /></Button>
                    </div>
                  ) : (
                    <Badge variant="secondary" className="flex items-center gap-2">
                      <CategoryIcon category={transaction.category} className="h-3.5 w-3.5" />
                      {transaction.category}
                    </Badge>
                  )}
                </TableCell>
                <TableCell>{isClient ? format(new Date(transaction.date), "PPP") : ""}</TableCell>
                <TableCell className="text-right">{formatCurrency(transaction.amount)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
