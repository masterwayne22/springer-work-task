import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalesPulse — Sales Dashboard 2022–2024",
  description: "Sales analytics dashboard built with Next.js 15, Recharts, and Tailwind CSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
