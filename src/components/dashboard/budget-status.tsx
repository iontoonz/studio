import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { budgets } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "../icons/category-icon";
import { AlertCircle } from "lucide-react";

export default function BudgetStatus() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Budget Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {budgets.map((budget) => {
          const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
          const isOverBudget = budget.spent > budget.limit;
          const isApproachingLimit = percentage > 80 && !isOverBudget;

          return (
            <div key={budget.category} className="space-y-2">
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
