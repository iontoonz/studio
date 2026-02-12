"use client";

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Feather, LayoutDashboard, Settings, Wallet } from "lucide-react";

export function MainSidebar() {
  return (
    <>
      <SidebarHeader>
        <div className="inline-flex items-center gap-2">
            <Feather className="size-8 text-primary" />
            <span className="text-lg font-semibold">VerdeBudget</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Dashboard" isActive>
              <LayoutDashboard />
              Dashboard
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Budgets">
              <Wallet />
              Budgets
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings">
              <Settings />
              Settings
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <p className="px-2 text-xs text-muted-foreground">
          © {new Date().getFullYear()} VerdeBudget
        </p>
      </SidebarFooter>
    </>
  );
}
