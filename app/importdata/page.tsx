"use client";

import UploadFile from "@/components/UploadFile";
import { useApp } from "@/context/AppContext";

const Page = () => {
  const { handleImportCsv, resetItems } = useApp();

  return (
    <>
      <UploadFile onadd={handleImportCsv} onReset={resetItems} />
    </>
  );
};

export default Page;
