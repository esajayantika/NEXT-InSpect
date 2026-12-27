"use client";

import { Sidebar, SidebarContent, SidebarMenuItem, SidebarMenu, SidebarMenuButton, SidebarGroup, SidebarHeader, SidebarFooter, useSidebar } from "@/components/ui/sidebar";
import Logo from "@/assets/Logo-InSpect.png";
import SingleLogo from "@/assets/InspectBg.png";
import Image from "next/image";
import Link from "next/link";
import { Store } from "lucide-react";
import Dashboard from "@/assets/navbar/dashboard.svg";
import Report from "@/assets/navbar/reports.svg";
import Data from "@/assets/navbar/data.svg";
import { useState, useEffect } from "react";

export function AppSidebar() {
  const { setOpenMobile } = useSidebar();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id); // bersihkan saat komponen lepas
  }, []);

  //format date reusable
  const tanggal = now
    ? now.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";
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
              <SidebarMenuButton render={<Link href="/" onClick={() => setOpenMobile(false)} />} tooltip={"Dashboard"}>
                <Image src={Dashboard} alt="logo-dashboard" className="size-5 shrink-0 " />
                <span>Dashboard</span>
              </SidebarMenuButton>
              <SidebarMenuButton render={<Link href="/reports" onClick={() => setOpenMobile(false)} />} tooltip={"Detail Report"}>
                <Image src={Report} alt="logo-report" className="size-5 shrink-0 " />
                <span>Detail Reports</span>
              </SidebarMenuButton>
              <SidebarMenuButton render={<Link href="/importdata" onClick={() => setOpenMobile(false)} />} tooltip={"Import Data"}>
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
            <SidebarMenuButton size={"lg"}>
              <Store className="h-4 shrink-0 group-data-[collapsible=icon]:justify-center" strokeWidth={2} />
              <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
                <span className="text-sm font-medium">SO-003345</span>
                <span className="text-xs text-ink-muted">Store Demo</span>
              </div>
            </SidebarMenuButton>
            <div className="text-label-field px-2 border-0 rounded-badge text-action bg-surface-selected group-data-[collapsible=icon]:hidden">{tanggal}</div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
