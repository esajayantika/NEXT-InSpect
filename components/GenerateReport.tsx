"use client";

import type { Report } from "../types";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import ShortandFilter from "@/components/Organism/ShortandFilter";

type GenerateReportProps = {
  onGenerate: () => void;
  reports: Report[] | null;
};

const GenerateReport = ({ onGenerate, reports }: GenerateReportProps) => {
  return (
    <div>
      <div>
        <div className="text-label-nav text-control-fg font-bold">STOCK COUNT VALIDATION</div>
        <h1>Detail Reports</h1>
        <div className="text-body-m">Review all findings and revise the actual count as needed.</div>
      </div>
      <Button variant={"default"} size={"xl"} className={"mt-1"} onClick={onGenerate}>
        Generate
      </Button>

      <div className="flex flex-col w-full bg-surface p-4 rounded-lg mt-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col">
            <h4>All Reports</h4>
            <p className="text-body-s">
              {reports?.filter((report) => report.variance !== 0).length} findings from {reports?.length} data.
            </p>
          </div>
          <div className="flex flex-col lg:flex-row">
            <Field orientation="horizontal">
              <Input type="search" placeholder="Search..." />
            </Field>
            <ShortandFilter />
          </div>
        </div>
        <div className="w-full overflow-hidden rounded-md border">
          <Table className="w-full min-w-150 lg:min-w-0 lg:table-fixed" containerClassName="max-h-150 overflow-auto">
            <TableHeader className="sticky top-0 z-10 bg-background">
              <TableRow>
                <TableHead className="lg:w-[8%]">SKU</TableHead>
                <TableHead className="lg:w-[32%]">Name</TableHead>
                <TableHead className="lg:w-[42%]">Issues</TableHead>
                <TableHead className="text-center lg:w-[6%]">SOH</TableHead>
                <TableHead className="text-center lg:w-[6%] whitespace-nowrap">Actual</TableHead>
                <TableHead className="text-center lg:w-[6%] whitespace-nowrap">Var</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports &&
                reports
                  .filter((report) => report.variance !== 0)
                  .map((report, index) => (
                    <TableRow key={index}>
                      <TableCell>{report.sku}</TableCell>
                      <TableCell className="truncate">{report.name}</TableCell>
                      <TableCell className="truncate">{report.reasons.length > 0 ? report.reasons.join(", ") : "-"}</TableCell>
                      <TableCell className="text-center">{report.soh}</TableCell>
                      <TableCell className="text-center">{report.actualCount}</TableCell>
                      <TableCell className="text-center">{report.variance}</TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default GenerateReport;
