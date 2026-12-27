import { Sidebar, SidebarContent, SidebarMenuItem, SidebarMenu, SidebarMenuButton, SidebarGroup, SidebarHeader, SidebarFooter } from "@/components/ui/sidebar";
import Logo from "@/assets/Logo-InSpect.png";
import SingleLogo from "@/assets/InspectBg.png";
import Image from "next/image";
import Link from "next/link";
import { Store } from "lucide-react";
import Dashboard from "@/assets/navbar/dashboard.svg";
import Report from "@/assets/navbar/reports.svg";
import Data from "@/assets/navbar/data.svg";

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Image src={SingleLogo} alt="logo-inspect" className="hidden size-8 object-contain group-data-[collapsible=icon]:block " />
        <Image src={Logo} loading="eager" alt="logo-complete" className=" h-10 self-start w-auto group-data-[collapsible=icon]:hidden " />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<Link href="/" />} tooltip={"Dashboard"}>
                <Image src={Dashboard} alt="logo-dashboard" className="size-5 shrink-0 " />
                <span>Dashboard</span>
              </SidebarMenuButton>
              <SidebarMenuButton render={<Link href="/reports" />} tooltip={"Detail Report"}>
                <Image src={Report} alt="logo-report" className="size-5 shrink-0 " />
                <span>Detail Reports</span>
              </SidebarMenuButton>
              <SidebarMenuButton render={<Link href="/importdata" />} tooltip={"Import Data"}>
                <Image src={Data} alt="logo-data" className="size-5 shrink-0 " />
                <span>Data</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Store className="h-4 w-4 shrink-0 strokeWidth={2}" />
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-medium">SO-003345</span>
                <span className="text-xs text-ink-muted">Store Demo</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
