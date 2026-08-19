export function PerformanceChart() {
  return <svg className="line-chart" viewBox="0 0 660 190" preserveAspectRatio="none" role="img" aria-label="Portfolio performance chart">
    <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#2475e8" stopOpacity=".22"/><stop offset="1" stopColor="#2475e8" stopOpacity="0"/></linearGradient></defs>
    <path className="gridline" d="M0 28H660M0 78H660M0 128H660M0 178H660"/>
    <path d="M0,145 C42,130 57,143 91,114 S143,118 174,99 S220,106 255,76 S315,89 343,62 S398,81 433,46 S478,55 511,30 S570,44 602,18 S637,26 660,8 L660,190 L0,190Z" fill="url(#area)"/>
    <path className="portfolio-line" d="M0,145 C42,130 57,143 91,114 S143,118 174,99 S220,106 255,76 S315,89 343,62 S398,81 433,46 S478,55 511,30 S570,44 602,18 S637,26 660,8"/>
    <path className="index-line" d="M0,151 C48,142 70,153 102,132 S146,140 185,119 S231,124 268,107 S321,111 358,87 S407,93 445,74 S498,85 532,58 S600,64 660,39"/>
  </svg>;
}
