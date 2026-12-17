import type { Report } from "../types";
import Image from "next/image";
import NotScan from "@/assets/dashboard/Ikon kategori.svg";
import HighValue from "@/assets/dashboard/Ikon kategori high price.svg";
import Abnormal from "@/assets/dashboard/Ikon kategori abnormal.svg";
import Sc from "@/assets/dashboard/Ikon kategori sc.svg";
import Dmove from "@/assets/dashboard/Ikon kategori deadmov.svg";

type GenerateReportProps = {
  reports: Report[] | null;
};

const Dashboard = ({ reports }: GenerateReportProps) => {
  // perhitungan masing masing flag reason
  const Summary = (reports ?? []).reduce(
    (acc, report) => {
      if (report.reasons.includes("Item not scanned!")) {
        acc.NotScanned += 1;
      }
      if (report.reasons.includes("High Value Variance!")) {
        acc.HighValue += 1;
      }
      if (report.reasons.includes("Abnormal Variance!")) {
        acc.AbnormalValue += 1;
      }
      if (report.reasons.includes("Item Stock Control!")) {
        acc.StockControl += 1;
      }
      if (report.reasons.includes("Item Slow & Dead Moving!")) {
        acc.SlowMoving += 1;
      }
      return acc;
    },
    { NotScanned: 0, HighValue: 0, AbnormalValue: 0, StockControl: 0, SlowMoving: 0 },
  );

  return (
    <div>
      <h4>Category Summary</h4>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-5 lg:gap-3 mt-3 lg:h-parameter">
        <div className="bg-surface p-4 rounded-parameter ">
          <div className="flex justify-between">
            <Image className="size-7.5 shrink-0" src={NotScan} alt="Notscan" />
            <span className=" flex items-center gap-1.5 rounded-full bg-critical-bg p-2 text-badge text-critical-fg">
              <span className=" inline-block shrink-0 h-1.5 w-1.5 rounded-full bg-critical-fg"></span>
              Critical
            </span>
          </div>
          <div className="text-table-cell mt-4">Item Not Scan</div>
          <div className="flex items-center gap-2">
            <div className="text-parameter">{Summary.NotScanned}</div>
            <div className="text-caption">Unit</div>
          </div>
        </div>
        <div className="bg-surface p-4 rounded-parameter">
          <div className="flex justify-between">
            <Image className="size-7.5 shrink-0" src={HighValue} alt="Highvalue" />
            <span className=" flex items-center gap-1.5 rounded-full bg-high-bg p-2 text-badge text-high-fg">
              <span className=" inline-block shrink-0 h-1.5 w-1.5 rounded-full bg-high-fg"></span>
              High
            </span>
          </div>
          <div className="text-table-cell mt-4">High Value Variance</div>
          <div className="flex items-center gap-2">
            <div className="text-parameter">{Summary.HighValue}</div>
            <div className="text-caption">Unit</div>
          </div>
        </div>
        <div className="bg-surface p-4 rounded-parameter">
          <div className="flex justify-between">
            <Image className="size-7.5 shrink-0" src={Abnormal} alt="Abnormal" />
            <span className=" flex items-center gap-1.5 rounded-full bg-abnormal-bg p-2 text-badge text-abnormal-fg">
              <span className=" inline-block shrink-0 h-1.5 w-1.5 rounded-full bg-abnormal-fg"></span>
              Abnormal
            </span>
          </div>
          <div className="text-table-cell mt-4 ">Abnormal Variance</div>
          <div className="flex items-center gap-2">
            <div className="text-parameter">{Summary.AbnormalValue}</div>
            <div className="text-caption">Unit</div>
          </div>
        </div>
        <div className="bg-surface p-4 rounded-parameter">
          <div className="flex justify-between">
            <Image className="size-7.5 shrink-0" src={Sc} alt="Stockcontrol" />
            <span className=" flex items-center gap-1.5 rounded-full bg-control-bg p-2 text-badge text-control-fg">
              <span className=" inline-block shrink-0 h-1.5 w-1.5 rounded-full bg-control-fg"></span>
              SC
            </span>
          </div>
          <div className="text-table-cell mt-4">Stock Control Variance</div>
          <div className="flex items-center gap-2">
            <div className="text-parameter">{Summary.StockControl}</div>
            <div className="text-caption">Unit</div>
          </div>
        </div>
        <div className="bg-surface p-4 rounded-parameter gap-4">
          <div className="flex justify-between">
            <Image className="size-7.5 shrink-0" src={Dmove} alt="Deadmoving" />
            <span className=" flex items-center gap-1.5 rounded-full bg-default-bg p-2 text-badge text-default-fg">
              <span className=" inline-block shrink-0 h-1.5 w-1.5 rounded-full bg-default-fg"></span>
              Slow
            </span>
          </div>
          <div className="text-table-cell mt-4">Item Slow & Dead Moving</div>
          <div className="flex items-center gap-2">
            <div className="text-parameter">{Summary.SlowMoving}</div>
            <div className="text-caption">Unit</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
