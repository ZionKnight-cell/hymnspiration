import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";
import { HostModeBadge } from "@/components/HostModeBadge";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hymnspiration 2.0",
  description: "Live companion app for the MYF Hymnspiration meeting.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // The bottom nav is fixed, so zoom-on-rotate reflow is not wanted, but
  // pinch zoom stays enabled for accessibility.
  themeColor: "#0b0f19",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full antialiased">
        <HostModeBadge />
        {/* Bottom padding leaves room for the fixed nav plus the iOS home bar. */}
        <div className="mx-auto flex min-h-dvh w-full max-w-screen-sm flex-col pb-[calc(4.75rem+env(safe-area-inset-bottom))]">
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
