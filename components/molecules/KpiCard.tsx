import React from "react";
import { Card } from "@/components/atoms/Card";
import { Badge } from "@/components/atoms/Badge";
import { StatNumber } from "@/components/atoms/StatNumber";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change?: number; // percent change from prev year
  icon: React.ReactNode;
  accentColor?: string;
}

export function KpiCard({ title, value, prefix = "", suffix = "", change, icon, accentColor = "bg-indigo-500" }: KpiCardProps) {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className={`rounded-xl p-2.5 ${accentColor} bg-opacity-10`}>
          <div className={`text-${accentColor.replace("bg-", "")}`}>{icon}</div>
        </div>
        {change !== undefined && (
          <Badge variant={isPositive ? "success" : isNegative ? "danger" : "default"}>
            <span className="flex items-center gap-1">
              {isPositive ? <TrendingUp size={11} /> : isNegative ? <TrendingDown size={11} /> : <Minus size={11} />}
              {Math.abs(change).toFixed(1)}%
            </span>
          </Badge>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <StatNumber value={value} prefix={prefix} suffix={suffix} className="text-2xl text-slate-900" />
      </div>
    </Card>
  );
}
