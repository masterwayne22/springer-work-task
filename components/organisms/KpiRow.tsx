import React from "react";
import { KpiCard } from "@/components/molecules/KpiCard";
import { DollarSign, TrendingUp, Package } from "lucide-react";
import type { YearData } from "@/lib/salesData";
import { salesData } from "@/lib/salesData";

interface KpiRowProps {
  yearData: YearData;
}

function calcChange(current: number, prevYear: number, field: "totalSales" | "totalProfit" | "totalQuantity") {
  const prev = salesData.find((d) => d.year === prevYear);
  if (!prev) return undefined;
  return ((current - prev[field]) / prev[field]) * 100;
}

export function KpiRow({ yearData }: KpiRowProps) {
  const prevYear = yearData.year - 1;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <KpiCard
        title="Total Revenue"
        value={yearData.totalSales}
        prefix="$"
        change={calcChange(yearData.totalSales, prevYear, "totalSales")}
        icon={<DollarSign size={20} className="text-indigo-600" />}
        accentColor="bg-indigo-500"
      />
      <KpiCard
        title="Total Profit"
        value={yearData.totalProfit}
        prefix="$"
        change={calcChange(yearData.totalProfit, prevYear, "totalProfit")}
        icon={<TrendingUp size={20} className="text-emerald-600" />}
        accentColor="bg-emerald-500"
      />
      <KpiCard
        title="Units Sold"
        value={yearData.totalQuantity}
        change={calcChange(yearData.totalQuantity, prevYear, "totalQuantity")}
        icon={<Package size={20} className="text-violet-600" />}
        accentColor="bg-violet-500"
      />
    </div>
  );
}
