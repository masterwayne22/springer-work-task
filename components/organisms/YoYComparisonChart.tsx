"use client";
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { salesData } from "@/lib/salesData";
import { Card } from "@/components/atoms/Card";

const COLORS = { 2022: "#94a3b8", 2023: "#818cf8", 2024: "#6366f1" };

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export function YoYComparisonChart() {
  const data = months.map((month, i) => {
    const row: Record<string, string | number> = { month };
    salesData.forEach((yd) => {
      row[yd.year] = yd.monthly[i]?.sales ?? 0;
    });
    return row;
  });

  return (
    <Card>
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-800">Year-over-Year Comparison</h3>
        <p className="text-xs text-slate-500 mt-0.5">Monthly sales across all three years</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <YAxis
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              width={50}
            />
            <Tooltip
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(v: any) =>
                new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(v))
              }
              contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
            {salesData.map((yd) => (
              <Line
                key={yd.year}
                type="monotone"
                dataKey={String(yd.year)}
                stroke={COLORS[yd.year as keyof typeof COLORS]}
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
