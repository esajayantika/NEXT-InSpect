"use client";

import Dashboard from "@/components/Dashboard";
import DashboardHero from "@/components/DashboardHero";
import TopReport from "@/components/TopReport";
import { useApp } from "@/context/AppContext";

export default function Page() {
  const { reports } = useApp();
  return (
    <>
      <DashboardHero />
      <Dashboard reports={reports} />
      <TopReport reports={reports} />
    </>
  );
}
