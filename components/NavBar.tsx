import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/Logo-InSpect.png";
import Gudang from "@/assets/navbar/Ikon-gudang.svg";
import Dashboard from "@/assets/navbar/dashboard.svg";
import Report from "@/assets/navbar/reports.svg";
import Data from "@/assets/navbar/data.svg";

const NavBar = () => {
  return (
    <div className="flex flex-wrap items-center py-2 px-4 lg:h-full lg:flex-col lg:flex-nowrap justify-between lg:items-stretch gap-3 lg:gap-7 lg:p-2.5 bg-surface border-0 lg:border-r border-[#cbd5e1]">
      <div className="contents lg:flex lg:flex-col lg:gap-5 justify-center">
        <Image src={Logo} loading="eager" alt="logo-inspect" className="order-1 h-10 w-auto lg:order-0 lg:h-auto lg:w-full" />

        <nav className="order-3 flex w-full overflow-x-auto lg:order-0 lg:flex-col lg:overflow-visible">
          <div className="hidden lg:block px-3 pb-1 text-xs font-medium text-ink-muted">Menu</div>

          <Link href="/" className=" flex shrink-0 items-center gap-1 whitespace-nowrap rounded-control px-3 py-2 hover:bg-primary-100">
            <Image src={Dashboard} alt="logo-dashboard" className="size-5 shrink-0" />
            Dashboard
          </Link>

          <Link href="/reports" className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-control px-3 py-2 hover:bg-primary-100">
            <Image src={Report} alt="logo-report" className="size-5 shrink-0" />
            Detail Reports
          </Link>

          <Link href="/importdata" className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-control px-3 py-2 hover:bg-primary-100">
            <Image src={Data} alt="logo-data" className="size-5 shrink-0" />
            Data
          </Link>
        </nav>
      </div>

      <div className="order-2 flex items-center gap-3 lg:order-0">
        <Image src={Gudang} alt="logo-lokasi" className="size-10 shrink-0 rounded-control object-cover" />
        <div>
          <div className="text-sm font-medium">Gudang Utama</div>
          <div className="text-xs text-ink-muted">Lokasi Aktif</div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
