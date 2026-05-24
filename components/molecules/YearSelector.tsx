"use client";
import { Button } from "@/components/atoms/Button";
import { AVAILABLE_YEARS } from "@/lib/salesData";

interface YearSelectorProps {
  selectedYear: number;
  onYearChange: (year: number) => void;
}

export function YearSelector({ selectedYear, onYearChange }: YearSelectorProps) {
  return (
    <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
      {AVAILABLE_YEARS.map((year) => (
        <button
          key={year}
          onClick={() => onYearChange(year)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer
            ${selectedYear === year
              ? "bg-white text-indigo-600 shadow-sm"
              : "text-slate-500 hover:text-slate-800"
            }`}
        >
          {year}
        </button>
      ))}
    </div>
  );
}
