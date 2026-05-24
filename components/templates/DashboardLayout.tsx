import React from "react";
import Link from "next/link";
import { BarChart2, LayoutDashboard, Database, GitBranch } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top navbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <BarChart2 size={18} className="text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg tracking-tight">SalesPulse</span>
            <span className="hidden sm:inline-block text-xs bg-indigo-100 text-indigo-600 font-semibold px-2 py-0.5 rounded-full">2022–2024</span>
          </div>
          <nav className="flex items-center gap-1">
            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors"
            >
              <LayoutDashboard size={15} />
              Dashboard
            </Link>
            <a
              href="https://www.kaggle.com/datasets/vivek468/superstore-dataset-final"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <Database size={15} />
              Data Source
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <GitBranch size={15} />
              GitHub
            </a>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-400">
        Data inspired by{" "}
        <a href="https://www.kaggle.com/datasets/vivek468/superstore-dataset-final" className="underline hover:text-slate-600" target="_blank" rel="noopener noreferrer">
          Kaggle Superstore Dataset
        </a>{" "}
        · Built with Next.js 15, Recharts, Tailwind CSS
      </footer>
    </div>
  );
}
