"use client";

import React, { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/templates/DashboardLayout";
import { KpiRow } from "@/components/organisms/KpiRow";
import { SalesChart } from "@/components/organisms/SalesChart";
import { YoYComparisonChart } from "@/components/organisms/YoYComparisonChart";
import { SalesTable } from "@/components/organisms/SalesTable";
import { YearSelector } from "@/components/molecules/YearSelector";
import { ChartTypeSwitcher, ChartType } from "@/components/molecules/ChartTypeSwitcher";
import { SalesFilter } from "@/components/molecules/SalesFilter";
import { Card } from "@/components/atoms/Card";
import { getYearData, getFilteredMonthly } from "@/lib/salesData";

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState<number>(0);

  const yearData = getYearData(selectedYear)!;
  const filteredMonthly = useMemo(
    () => getFilteredMonthly(selectedYear, threshold),
    [selectedYear, threshold]
  );

  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Sales Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">
          Annual performance overview based on the{" "}
          <a
            href="https://www.kaggle.com/datasets/vivek468/superstore-dataset-final"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 underline hover:text-indigo-800"
          >
            Kaggle Superstore Dataset
          </a>
        </p>
      </div>

      {/* Year selector */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <YearSelector selectedYear={selectedYear} onYearChange={setSelectedYear} />
        <SalesFilter
          threshold={threshold}
          onThresholdChange={setThreshold}
          filteredCount={filteredMonthly.length}
          totalCount={yearData.monthly.length}
        />
      </div>

      {/* KPI cards */}
      <div className="mb-6">
        <KpiRow yearData={yearData} />
      </div>

      {/* Main chart */}
      <Card className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Monthly Sales & Profit — {selectedYear}</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {threshold > 0 ? `Filtered to months with sales ≥ $${threshold.toLocaleString()}` : "All months shown"}
            </p>
          </div>
          <ChartTypeSwitcher activeType={chartType} onChange={setChartType} />
        </div>
        <SalesChart data={filteredMonthly} chartType={chartType} year={selectedYear} />
      </Card>

      {/* YoY + Table side by side on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <YoYComparisonChart />
        <SalesTable data={filteredMonthly} />
      </div>
    </DashboardLayout>
  );
}
