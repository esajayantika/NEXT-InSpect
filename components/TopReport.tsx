"use client";

import type { Report } from "../types";
import Link from "next/link";
import { useMemo } from "react";

type GenerateReportProps = {
  reports: Report[] | null;
};

const TopReport = ({ reports }: GenerateReportProps) => {
  // ambil 5 report dengan total flag (reasons) terbanyak
  const topReports = useMemo(() => [...(reports ?? [])].sort((a, b) => b.totalFlags - a.totalFlags).slice(0, 5), [reports]);

  return (
    <div className="flex flex-col bg-surface rounded-panel p-4">
      <div className="flex flex-col lg:flex-row lg:justify-between">
        <div className="flex flex-col">
          <h4>Immediate Action Required</h4>
          <div className="text-body-s">Top 5 Priority issues to check first</div>
        </div>
        <Link
          href="/reports"
          className="group inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-primary-50 bg-white px-3.5 py-2 text-xs font-medium text-action shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>See All Reports</span>
          <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5">
            &rarr;
          </span>
        </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 mt-8 px-1 lg:px-0 gap-3">
        {topReports.map((report) => (
          <div className="bg-surface gap-3 p-4 rounded-parameter border border-[#cbd5e1]" key={report.sku}>
            <div className="text-table-cell font-bold text-primary-500"> {report.sku}</div>
            <div className="text-body-l font-bold">{report.name}</div>
            <div className="flex justify-between bg-abnormal-bg mb-2 p-2 rounded-badge gap-2">
              <div className="flex flex-col">
                <div className="text-table-header">Variance QTY</div>
                <div className="text-table-cell text-critical-fg">{report.variance}</div>
              </div>
              <div className="flex flex-col">
                <div className="text-table-header">Detected Issues</div>
                <div className="text-table-cell text-critical-fg">{report.totalFlags}</div>
              </div>
            </div>
            <div className="text-table-header text-critical-fg">Issues</div>
            <ul className="text-body-m">
              {report.reasons.map((reason, index) => (
                <li key={index}>{reason}</li>
              ))}
            </ul>
            <div className="flex justify-between">
              <div className="text-table-header">Conclusion : {report.status}</div>
              <button className="rounded-badge border-[#cbd5e1] text-action">
                <i className="bi bi-pencil-square"></i> EDIT
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopReport;
