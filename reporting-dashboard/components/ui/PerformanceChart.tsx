"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Benchmark = {
  id: string;
  name: string;
  color: string;
};

type PerformanceChartProps = {
  data?: Record<string, string | number>[];
  benchmarks?: Benchmark[];
};

const benchmarkColors: Record<string, string> = {
  blue: "#2563eb",
  purple: "#8b5cf6",
  green: "#10b981",
  orange: "#f59e0b",
  red: "#ef4444",
  gray: "#64748b",
};

const overviewData = [
  { date: "Aug 25", portfolio: 0, nasdaq: 0 },
  { date: "Nov 25", portfolio: 3.2, nasdaq: 2.5 },
  { date: "Feb 26", portfolio: 6.8, nasdaq: 5.1 },
  { date: "May 26", portfolio: 10.5, nasdaq: 8.6 },
  { date: "Aug 26", portfolio: 14.2, nasdaq: 11.8 },
];

export function PerformanceChart({ data = overviewData, benchmarks = [{ id: "nasdaq", name: "NASDAQ", color: "gray" }] }: PerformanceChartProps) {
  return (
    <div className="line-chart" style={{ width: "100%", height: 380 }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} minTickGap={24} />
          <YAxis tickFormatter={(value: number) => `${value.toFixed(0)}%`} tick={{ fontSize: 12 }} />
          <Tooltip formatter={(value) => `${Number(value).toFixed(2)}%`} />
          <Line type="monotone" dataKey="portfolio" name="Portfolio" stroke="#2563eb" strokeWidth={3} dot={false} activeDot={{ r: 5 }} />
          {benchmarks.map((benchmark) => (
            <Line
              key={benchmark.id}
              type="monotone"
              dataKey={benchmark.id}
              name={benchmark.name}
              stroke={benchmarkColors[benchmark.color] ?? "#64748b"}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
