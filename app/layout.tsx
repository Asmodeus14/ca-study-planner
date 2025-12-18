import type { Metadata } from "next";
import Link from "next/link";
import LiveClock from "@/app/components/LiveClock";
import "./globals.css";

export const metadata: Metadata = {
  title: "CA Intermediate Study Planner",
  description: "Jan–April CA Intermediate roadmap with daily execution",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {/* HEADER */}
        <header className="sticky top-0 z-50 bg-black/70 backdrop-blur border-b border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            {/* Left */}
            <div>
              <h1 className="text-lg font-semibold tracking-wide">
                CA Study Planner
              </h1>
              <LiveClock />
            </div>

            {/* Right */}
            <nav className="flex gap-5 text-sm text-gray-300">
              <Link href="/" className="hover:text-white transition">
                Roadmap
              </Link>
              <Link href="/grp-1" className="hover:text-white transition">
                Group 1
              </Link>
              <Link href="/grp-2" className="hover:text-white transition">
                Group 2
              </Link>
              <Link href="/revision" className="hover:text-white transition">
                Revision
              </Link>
            </nav>
          </div>
        </header>

        {/* MAIN CONTENT (SCROLL AREA) */}
        <main className="relative">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="mt-20 border-t border-white/10 text-center text-xs text-gray-400 py-6">
          • Stay consistent
        </footer>
      </body>
    </html>
  );
}
