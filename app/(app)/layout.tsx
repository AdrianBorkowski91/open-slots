import type { ReactNode } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar/app-sidebar";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <SidebarTrigger
        className="fixed bottom-6 right-6 z-40 size-12
             rounded-full bg-primary text-primary-foreground md:hidden "
      />
      <AppSidebar />
      <SidebarInset>
        <>{children}</>
      </SidebarInset>
    </SidebarProvider>
  );
}
