import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArtemisFlow",
  description: "Local job tracker built with Next.js, no login required, with browser localStorage persistence.",
  icons: {
    icon: "/artemisflow-icon.png",
    shortcut: "/artemisflow-icon.png",
    apple: "/artemisflow-icon.png"
  }
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#020b2b] font-sans text-[#e6edf8] [background:radial-gradient(circle_at_12%_15%,rgba(56,189,248,0.17)_0%,transparent_34%),radial-gradient(circle_at_90%_8%,rgba(168,85,247,0.14)_0%,transparent_32%),#020b2b]">
        {children}
      </body>
    </html>
  );
}
