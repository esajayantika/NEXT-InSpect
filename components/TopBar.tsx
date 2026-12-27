"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { SidebarTrigger } from "./ui/sidebar";

const breadcrumbs: Record<string, string> = {
  "/": "/Dashboard",
  "/reports": "/Detail-reports",
  "/importdata": "/Import-data",
};

const TopBar = () => {
  const pathname = usePathname();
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
    <>
      <header className="flex flex-col lg:flex-row lg:justify-between sticky top-0 z-50 gap-2 px-2 md:pl-6 py-3 lg:h-topbar lg:items-center lg:px-8 lg:py-0 bg-surface border-b border-line">
        <div className="text-label-field font-bold flex gap-3 items-center">
          <SidebarTrigger className="md:absolute md:left-0 md:top-10 md:z-20 md:-translate-x-1/2 md:rounded-full md:border md:bg-white md:shadow-sm" />
          {breadcrumbs[pathname] ?? pathname}
        </div>
        <div className="flex justify-between lg:items-center gap-3">
          <div className="text-label-field">{tanggal}</div>
          <div className="px-1 py-1 text-table-header border-0 rounded-badge text-action bg-surface-selected">SO-000345</div>
        </div>
      </header>
    </>
  );
};

export default TopBar;
