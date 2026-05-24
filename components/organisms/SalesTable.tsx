import React from "react";
import { Card } from "@/components/atoms/Card";
import type { SaleRecord } from "@/lib/salesData";

interface SalesTableProps {
  data: SaleRecord[];
}

const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export function SalesTable({ data }: SalesTableProps) {
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100">
        <h3 className="text-sm font-semibold text-slate-800">Monthly Breakdown</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Month</th>
              <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Sales</th>
              <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Profit</th>
              <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Qty</th>
              <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Margin</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data.map((row) => {
              const margin = ((row.profit / row.sales) * 100).toFixed(1);
              return (
                <tr key={row.month} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3 font-medium text-slate-800">{row.month}</td>
                  <td className="px-6 py-3 text-right text-slate-700">{fmt(row.sales)}</td>
                  <td className="px-6 py-3 text-right text-emerald-600 font-medium">{fmt(row.profit)}</td>
                  <td className="px-6 py-3 text-right text-slate-600">{row.quantity.toLocaleString()}</td>
                  <td className="px-6 py-3 text-right">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      parseFloat(margin) > 13 ? "bg-emerald-100 text-emerald-700" :
                      parseFloat(margin) > 10 ? "bg-amber-100 text-amber-700" :
                      "bg-red-100 text-red-600"
                    }`}>
                      {margin}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {data.length === 0 && (
          <div className="py-12 text-center text-slate-400 text-sm">No records match your filter.</div>
        )}
      </div>
    </Card>
  );
}
