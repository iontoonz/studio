import { SidebarTrigger } from "@/components/ui/sidebar";
import { AddExpenseForm } from "@/components/dashboard/add-expense-form";
import { UserNav } from "./user-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 md:px-8">
      <SidebarTrigger className="md:hidden" />
      <div className="flex items-center gap-4 ml-auto">
        <AddExpenseForm />
        <UserNav />
      </div>
    </header>
  );
}
