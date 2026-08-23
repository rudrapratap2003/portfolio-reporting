"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Benchmark = {
  id: string;
  name: string;
  return: number;
  color: string;
};

type Props = {
  data: Record<string, string | number>[];
  benchmarks: Benchmark[];
};

const benchmarkColors: Record<string, string> = {
  blue: "#3b82f6",
  purple: "#8b5cf6",
  green: "#10b981",
  orange: "#f59e0b",
  red: "#ef4444",
  gray: "#64748b",
};

export function Performance({
  data,
  benchmarks,
}: Props) {
  return (
    <div
      style={{
        width: "100%",
        height: 380,
      }}
    >
      <ResponsiveContainer>
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            left: 0,
            bottom: 10,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            opacity={0.15}
          />

          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
          />

          <YAxis
            tickFormatter={(value) =>
              `${value.toFixed(0)}%`
            }
            tick={{ fontSize: 12 }}
          />

          <Tooltip
            formatter={(value) =>
              `${Number(value).toFixed(2)}%`
            }
          />

          {/* Portfolio */}
          <Line
            type="monotone"
            dataKey="portfolio"
            name="Portfolio"
            stroke="#2563eb"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 5 }}
          />

          {/* Selected benchmarks */}
          {benchmarks.map((benchmark) => (
            <Line
              key={benchmark.id}
              type="monotone"
              dataKey={benchmark.id}
              name={benchmark.name}
              stroke={
                benchmarkColors[
                  benchmark.color
                ] ?? "#64748b"
              }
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