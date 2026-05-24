"use client";
import { BarChart2, LineChart, PieChart } from "lucide-react";

export type ChartType = "bar" | "line" | "pie";

interface ChartTypeSwitcherProps {
  activeType: ChartType;
  onChange: (type: ChartType) => void;
}

const chartTypes: { type: ChartType; label: string; icon: React.ReactNode }[] = [
  { type: "bar", label: "Bar", icon: <BarChart2 size={15} /> },
  { type: "line", label: "Line", icon: <LineChart size={15} /> },
  { type: "pie", label: "Pie", icon: <PieChart size={15} /> },
];

export function ChartTypeSwitcher({ activeType, onChange }: ChartTypeSwitcherProps) {
  return (
    <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
      {chartTypes.map(({ type, label, icon }) => (
        <button
          key={type}
          onClick={() => onChange(type)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer
            ${activeType === type
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
            }`}
        >
          {icon}
          {label}
        </button>
      ))}
    </div>
  );
}
