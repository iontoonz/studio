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
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const menuItems = [
    { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/budgets', icon: Wallet, label: 'Budgets' },
    { href: '/settings', icon: Settings, label: 'Settings' },
];

export function MainSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="inline-flex items-center gap-2">
            <Feather className="size-8 text-primary" />
            <span className="text-lg font-semibold">VerdeBudget</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref legacyBehavior>
                    <SidebarMenuButton tooltip={item.label} isActive={pathname === item.href}>
                        <item.icon />
                        {item.label}
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          ))}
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
