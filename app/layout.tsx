import type { Metadata } from "next";
import { Poppins, DM_Sans, Inter } from "next/font/google";
import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import NavBar from "@/components/NavBar";
import TopBar from "@/components/TopBar";
import { AppProvider } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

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
    <html lang="en" className={cn(dmSans.variable, poppins.variable, "font-sans", inter.variable)}>
      <body className="min-h-screen flex flex-col lg:flex-row">
        <TooltipProvider>
          <AppProvider>
            <aside className="lg:sticky lg:top-0 lg:h-screen lg:w-sidebar shrink-0 text-ink">
              <NavBar />
            </aside>
            <div className="flex-1 flex flex-col min-w-0">
              <TopBar />
              <main className="flex flex-col gap-5 lg:gap-6 px-4 py-4 lg:px-8 lg:py-7 max-w-360">{children}</main>
            </div>
          </AppProvider>
        </TooltipProvider>
        <Analytics />
      </body>
    </html>
  );
}
