"use client";

import { useMemo, useState } from "react";
import { MetricCard } from "@/components/ui/MetricCard";
import { PerformanceChart } from "@/components/ui/PerformanceChart";

type Benchmark = {
  id: string;
  name: string;
  return: number;
  color: string;
};

type Props = {
  period: string;
  onPeriodChange: (period: string) => void;
  benchmark: {
    portfolioReturn: number;
    benchmarkReturn: number;
    alpha: number;
    timeframe: string;
  };
};

const BENCHMARKS: Benchmark[] = [
  {
    id: "nifty50",
    name: "NIFTY 50",
    return: 0.118,
    color: "blue",
  },
  {
    id: "sensex",
    name: "SENSEX",
    return: 0.104,
    color: "purple",
  },
  {
    id: "nifty500",
    name: "NIFTY 500",
    return: 0.126,
    color: "green",
  },
  {
    id: "nasdaq",
    name: "NASDAQ Composite",
    return: 0.091,
    color: "orange",
  },
  {
    id: "sp500",
    name: "S&P 500",
    return: 0.087,
    color: "red",
  },
  {
    id: "ftse100",
    name: "FTSE 100",
    return: 0.074,
    color: "gray",
  },
];

const PERIOD_DAYS: Record<string, number> = {
  "1D": 1,
  "1W": 7,
  "1M": 30,
  "3M": 90,
  "6M": 180,
  "1Y": 365,
};

function getStartDate(period: string) {
  const end = new Date();

  if (period === "Custom") {
    return new Date(
      end.getFullYear(),
      end.getMonth() - 5,
      end.getDate()
    );
  }

  const start = new Date(end);
  start.setDate(
    start.getDate() - (PERIOD_DAYS[period] ?? 365)
  );

  return start;
}

function getPointCount(period: string, startDate?: string, endDate?: string) {
  if (period === "Custom" && startDate && endDate) {
    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);
    const days = Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000));
    return Math.min(60, Math.max(8, Math.ceil(days / 7) + 1));
  }

  return { "1D": 2, "1W": 8, "1M": 13, "3M": 19, "6M": 25, "1Y": 31 }[period] ?? 25;
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "2-digit",
  });
}

function generatePerformanceData(
  period: string,
  portfolioReturn: number,
  benchmarks: Benchmark[],
  customStart?: string,
  customEnd?: string,
) {
  const start = period === "Custom" && customStart ? new Date(`${customStart}T00:00:00`) : getStartDate(period);
  const end = period === "Custom" && customEnd ? new Date(`${customEnd}T00:00:00`) : new Date();
  const days = getPointCount(period, customStart, customEnd);

  return Array.from({ length: days }, (_, index) => {
    const progress =
      index / Math.max(days - 1, 1);

    const date = new Date(
      start.getTime() +
        (end.getTime() - start.getTime()) * progress
    );

    const point: Record<string, string | number> = {
      date: formatDate(date),
      portfolio:
        progress * portfolioReturn * 100 +
        Math.sin(index * 1.7) * 0.35,
    };

    benchmarks.forEach((benchmark) => {
      point[benchmark.id] =
        progress * benchmark.return * 100 +
        Math.sin(index * 1.3 + benchmark.id.length) *
          0.3;
    });

    return point;
  });
}

export function Performance({
  period,
  onPeriodChange,
  benchmark,
}: Props) {
  const [selectedBenchmarks, setSelectedBenchmarks] =
    useState<string[]>([
      "nifty50",
      "sensex",
    ]);

  const [customStart, setCustomStart] = useState(
    "2026-01-01"
  );

  const [customEnd, setCustomEnd] = useState(
    "2026-08-24"
  );

  const toggleBenchmark = (id: string) => {
    setSelectedBenchmarks((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const activeBenchmarks = BENCHMARKS.filter(
    (benchmark) =>
      selectedBenchmarks.includes(benchmark.id)
  );

  const chartData = useMemo(
    () =>
      generatePerformanceData(
        period,
        benchmark.portfolioReturn,
        activeBenchmarks,
        customStart,
        customEnd,
      ),
    [
      period,
      benchmark.portfolioReturn,
      activeBenchmarks,
      customStart,
      customEnd,
    ]
  );

  const primaryBenchmark =
    activeBenchmarks[0] ?? BENCHMARKS[0];

  const primaryBenchmarkReturn =
    primaryBenchmark.return;

  const alpha =
    benchmark.portfolioReturn -
    primaryBenchmarkReturn;

  const startDate =
    period === "Custom"
      ? customStart
      : getStartDate(period)
          .toISOString()
          .split("T")[0];

  const endDate =
    period === "Custom"
      ? customEnd
      : new Date().toISOString().split("T")[0];

  return (
    <>
      <div className="hero-row">
        <div>
          <h2>Benchmark performance</h2>

          <p>
            Compare portfolio performance against
            multiple market benchmarks over your
            selected time horizon.
          </p>
        </div>
      </div>

      {/* Period selector */}
      <div className="periods">
        {[
          "1D",
          "1W",
          "1M",
          "3M",
          "6M",
          "1Y",
          "Custom",
        ].map((item) => (
          <button
            key={item}
            className={
              period === item ? "selected" : ""
            }
            onClick={() =>
              onPeriodChange(item)
            }
          >
            {item}
          </button>
        ))}
      </div>

      {/* Custom date selector */}
      {period === "Custom" && (
        <div className="custom-period">
          <label>
            Start date
            <input
              type="date"
              value={customStart}
              max={customEnd}
              onChange={(event) =>
                setCustomStart(event.target.value)
              }
            />
          </label>

          <label>
            End date
            <input
              type="date"
              value={customEnd}
              min={customStart}
              max={
                new Date()
                  .toISOString()
                  .split("T")[0]
              }
              onChange={(event) =>
                setCustomEnd(event.target.value)
              }
            />
          </label>
        </div>
      )}

      {/* Benchmark selector */}
      <section className="benchmark-selector panel">
        <div>
          <p className="eyebrow">
            BENCHMARKS
          </p>

          <h3>
            Compare against
          </h3>
        </div>

        <div className="benchmark-options">
          {BENCHMARKS.map((item) => {
            const active =
              selectedBenchmarks.includes(item.id);

            return (
              <button
                key={item.id}
                className={`benchmark-toggle ${
                  active ? "active" : ""
                }`}
                onClick={() =>
                  toggleBenchmark(item.id)
                }
              >
                <span
                  className={`benchmark-dot ${item.color}`}
                />

                {item.name}

                <span className="benchmark-check">
                  {active ? "✓" : ""}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main chart */}
      <section className="panel large-performance">
        <div className="panel-head">
          <div>
            <p className="eyebrow">
              RELATIVE PERFORMANCE
            </p>

            <h3>
              Portfolio vs. benchmarks{" "}
              <span>• {period}</span>
            </h3>

            <p className="chart-date-range">
              {formatDate(new Date(startDate))} —{" "}
              {formatDate(new Date(endDate))}
            </p>
          </div>

          <div className="chart-key">
            <span>
              <i className="dot blue" />
              Portfolio{" "}
              <b>
                {(benchmark.portfolioReturn * 100).toFixed(
                  1
                )}
                %
              </b>
            </span>

            {activeBenchmarks.map((item) => (
              <span key={item.id}>
                <i
                  className={`dot ${item.color}`}
                />

                {item.name}{" "}
                <b>
                  {(item.return * 100).toFixed(1)}%
                </b>
              </span>
            ))}
          </div>
        </div>

        <PerformanceChart
          data={chartData}
          benchmarks={activeBenchmarks}
        />

        <div className="chart-axis">
          {chartData
            .filter(
              (_, index) =>
                index === 0 ||
                index ===
                  Math.floor(
                    chartData.length / 2
                  ) ||
                index === chartData.length - 1
            )
            .map((point, index) => (
              <span key={index}>
                {point.date}
              </span>
            ))}
        </div>
      </section>

      {/* Performance cards */}
      <div className="comparison">
        <MetricCard
          label="Portfolio"
          value={`${(
            benchmark.portfolioReturn * 100
          ).toFixed(1)}%`}
          change={`Alpha ${
            alpha >= 0 ? "+" : ""
          }${(alpha * 100).toFixed(1)}%`}
          positive={alpha >= 0}
        />

        <MetricCard
          label={primaryBenchmark.name}
          value={`${(
            primaryBenchmarkReturn * 100
          ).toFixed(1)}%`}
          sub="Benchmark return"
        />

        {activeBenchmarks
          .slice(1)
          .map((item) => (
            <MetricCard
              key={item.id}
              label={item.name}
              value={`${(
                item.return * 100
              ).toFixed(1)}%`}
              sub="Benchmark return"
            />
          ))}
      </div>
    </>
  );
}
