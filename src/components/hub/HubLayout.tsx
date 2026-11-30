import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { TerminalHeader } from "./TerminalHeader";
import { TerminalFooter } from "./TerminalFooter";
import { AppSidebar } from "./AppSidebar";
import { getTool } from "@/lib/tools";

export const HubLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const slug = pathname.split("/")[1] ?? "";
    const tool = getTool(slug);
    if (!tool) return;

    window.__lovableEvents?.track?.("project.tool_opened", {
      tool_slug: tool.slug,
      category: tool.category ?? "Other",
    });
  }, [pathname]);

  return (
    <SidebarProvider>
      <div className="min-h-dvh flex w-full bg-background text-foreground">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex items-center gap-2 border-b border-border bg-background/95 backdrop-blur sticky top-0 z-40">
            <SidebarTrigger className="ml-2 text-muted-foreground hover:text-primary" />
            <div className="flex-1 min-w-0">
              <TerminalHeader />
            </div>
          </div>
          <main className="flex-1 w-full">
            <Outlet />
          </main>
          <TerminalFooter />
        </div>
      </div>
    </SidebarProvider>
  );
};
