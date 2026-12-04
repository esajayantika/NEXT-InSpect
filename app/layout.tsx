import type { Metadata } from "next";
import { Poppins, DM_Sans } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "InSpect",
  description: "Inventory validation layer app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${poppins.variable}`}>
      <body className="min-h-screen flex flex-col lg:flex-row">
        <aside className="lg:sticky lg:top-0 lg:h-screen lg:w-sidebar shrink-0 text-ink">
          <NavBar />
        </aside>
        <div className="flex-1 flex flex-col min-w-0">
          {/* topbar */}
          <header className="flex flex-wrap justify-between gap-2 px-4 py-3 lg:h-topbar items-center lg:px-8 lg:py-0">
            breadcrumb
            <div className="flex items-center gap-3">
              <span>03 Des 2026</span>
              <span>SO-000345</span>
            </div>
          </header>
          <main className="flex flex-col gap-5 lg:gap-6 px-4 py-4 lg:px-8 lg:py-7 max-w-[1440px]">{children}</main>
        </div>
      </body>
    </html>
  );
}
