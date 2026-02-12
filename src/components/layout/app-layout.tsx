import type { ReactNode } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { MainSidebar } from './main-sidebar';
import { Header } from './header';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="offcanvas">
        <MainSidebar />
      </Sidebar>
      <SidebarInset className="min-h-dvh flex flex-col bg-background">
        <Header />
        <main className="flex-1 p-4 sm:p-6 md:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
