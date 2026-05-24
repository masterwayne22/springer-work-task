import React from "react";

interface StatNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function StatNumber({ value, prefix = "", suffix = "", decimals = 0, className = "" }: StatNumberProps) {
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);

  return (
    <span className={`font-bold tabular-nums ${className}`}>
      {prefix}{formatted}{suffix}
    </span>
  );
}
