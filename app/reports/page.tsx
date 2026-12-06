"use client";

import GenerateReport from "@/components/GenerateReport";
import { useApp } from "@/context/AppContext";

const page = () => {
  const { reports, handleGenerateReport } = useApp();

  return (
    <>
      <GenerateReport onGenerate={handleGenerateReport} reports={reports} />
    </>
  );
};

export default page;
