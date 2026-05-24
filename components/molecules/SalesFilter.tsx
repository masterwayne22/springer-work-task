"use client";
import { Input } from "@/components/atoms/Input";
import { SlidersHorizontal } from "lucide-react";

interface SalesFilterProps {
  threshold: number;
  onThresholdChange: (val: number) => void;
  filteredCount: number;
  totalCount: number;
}

export function SalesFilter({ threshold, onThresholdChange, filteredCount, totalCount }: SalesFilterProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
      <Input
        label="Min Sales Threshold ($)"
        type="number"
        value={threshold}
        min={0}
        step={1000}
        onChange={(e) => onThresholdChange(Number(e.target.value))}
        leftIcon={<SlidersHorizontal size={14} />}
        helperText={`Showing ${filteredCount} of ${totalCount} months`}
        className="w-full sm:w-56"
      />
    </div>
  );
}
