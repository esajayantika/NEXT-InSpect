import Image from "next/image";
import BgLogo from "@/assets/InspectBg.png";
const DashboardHero = () => {
  return (
    <div className="relative flex flex-col bg-linear-to-br from-blue-600 to-indigo-800 p-6 overflow-hidden rounded-hero">
      {/* layer gradasi */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-400 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>

      {/* watermark */}
      <Image
        src={BgLogo}
        alt="watermark-logo"
        className="absolute z-0 right-[-10%] bottom-[-10%] w-40 h-auto opacity-10 pointer-events-none 
               lg:right-8 lg:bottom-1/2 lg:translate-y-1/2 lg:w-64"
      />

      <div className="relative z-10 flex flex-col gap-2">
        <div className="text-overline text-amber-50">Inventory Validation Layer</div>
        <h2 className="text-amber-50">Dashboard Variance</h2>
        <div className="text-body-m text-amber-50">Review stock discrepancies and prioritize findings before final results are approved</div>
      </div>
    </div>
  );
};

export default DashboardHero;
