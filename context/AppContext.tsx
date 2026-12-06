"use client";

import { createContext, useContext } from "react";
import useItems from "@/hooks/useItems";
import useReports from "@/hooks/useReports";
import type { ItemData, Report, CsvData } from "@/types";

type AppContextValue = {
  dataItem: ItemData[];
  reports: Report[] | null;
  handleImportCsv: (rows: CsvData[]) => void;
  resetItems: () => void;
  handleGenerateReport: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { dataItem, handleImportCsv, resetItems } = useItems();
  const { handleGenerateReport, reports } = useReports(dataItem);

  return <AppContext.Provider value={{ dataItem, handleImportCsv, resetItems, handleGenerateReport, reports }}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
