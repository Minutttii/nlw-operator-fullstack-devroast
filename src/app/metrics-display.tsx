"use client";

import NumberFlow from "@number-flow/react";

interface MetricsDisplayProps {
  total: number;
  avg: string;
}

export function MetricsDisplay({ total, avg }: MetricsDisplayProps) {
  return (
    <div className="flex items-center gap-2 text-text-tertiary text-[12px] mt-2 mb-8">
      <span>
        <NumberFlow value={total} /> codes roasted
      </span>
      <span className="font-bold">·</span>
      <span>
        avg score: <NumberFlow value={Number(avg)} format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} />/10
      </span>
    </div>
  );
}
