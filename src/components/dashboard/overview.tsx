import BudgetStatus from "./budget-status";
import RecentTransactions from "./recent-transactions";
import SpendingChart from "./spending-chart";
import SummaryCards from "./summary-cards";

export default function DashboardOverview() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-3">
        <SummaryCards />
      </div>
      <div className="lg:col-span-2">
        <SpendingChart />
      </div>
      <div className="lg:col-span-1">
        <BudgetStatus />
      </div>
      <div className="lg:col-span-3">
        <RecentTransactions />
      </div>
    </div>
  );
}
