import type { Report } from "../types";
import "./GenerateReport.css";

type GenerateReportProps = {
  onGenerate: () => void;
  reports: Report[] | null;
};

const GenerateReport = ({ onGenerate, reports }: GenerateReportProps) => {
  return (
    <div>
      <h1>Report Variance</h1>
      <div className="items-center justify-center min-h-10">
        <button className=" w-50 h-12.5 border border-amber-50 rounded-2xl text-surface text-body-m bg-action cursor-pointer" type="button" onClick={onGenerate}>
          Generate
        </button>
      </div>

      {reports &&
        reports.map((report, index) => (
          <div className="var-result" key={index}>
            <h4>Variance Report ID: {index}</h4>
            <div>
              <p>Item Sku : {report.sku}</p>
              <p>Name : {report.name}</p>
            </div>
            <div className="var-group">
              <p>Total Variance :</p>
              <span className="variance">{report.variance}</span>
            </div>
            <p>Conclusion : {report.status}</p>
            <div className="flag-card">
              <h5>Reason: </h5>
              <ul>
                {report.reasons.map((reason, index) => (
                  <li key={index}>{reason}</li>
                ))}
              </ul>
              <span>Total Flaged: {report.totalFlags}</span>
            </div>
          </div>
        ))}
    </div>
  );
};

export default GenerateReport;
