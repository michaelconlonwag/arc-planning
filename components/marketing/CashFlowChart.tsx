// Sample retirement cash-flow chart shown on the homepage.
// Bars every 2 years from 62 to 90; everything grows 2% a year.

const COLORS = { portfolio: "#0E5E5A", socialSecurity: "#D9A441", partTime: "#8DBFB9" };

export default function CashFlowChart({ wide = false }: { wide?: boolean }) {
  const W = wide ? 820 : 400;
  const ages: number[] = [];
  for (let a = 62; a <= 90; a += 2) ages.push(a);

  const rows = ages.map((age) => {
    const growth = Math.pow(1.02, age - 62);
    const need = 100 * growth;
    const partTime = age <= 64 ? 20 * growth : 0;
    const socialSecurity = age >= 67 ? 42 * growth : 0;
    return { age, need, partTime, socialSecurity, portfolio: need - partTime - socialSecurity };
  });

  const base = 175, k = 0.95, x0 = 44;
  const step = (W - x0 - 4) / 15, w = step * 0.64;
  const linePoints = rows.map((r, i) => [x0 + i * step + w / 2, base - r.need * k - 4]);
  const first = linePoints[0], last = linePoints[linePoints.length - 1];
  const path =
    `M${first[0] - 6} ${first[1] + 0.5} ` +
    linePoints.map((p) => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") +
    ` L${last[0] + 6} ${last[1] - 0.5}`;

  return (
    <svg viewBox={`0 0 ${W} 200`} width="100%" style={{ display: "block", margin: "6px 0 10px" }} role="img" aria-label="Sample retirement cash flow from age 62 to 90">
      {[0, 50, 100, 150].map((v) => {
        const y = base - v * k;
        return (
          <g key={v}>
            <line x1={x0 - 6} x2={W - 4} y1={y} y2={y} stroke="rgba(18,43,42,.08)" />
            <text x={x0 - 10} y={y + 4} textAnchor="end" fontSize="10" fill="#5C6B69">${v}{v ? "k" : ""}</text>
          </g>
        );
      })}
      {rows.map((r, i) => {
        const x = x0 + i * step;
        let y = base;
        const segments: [number, string][] = [
          [r.socialSecurity, COLORS.socialSecurity],
          [r.partTime, COLORS.partTime],
          [r.portfolio, COLORS.portfolio],
        ];
        return (
          <g key={r.age}>
            {segments.map(([value, color], j) => {
              if (!value) return null;
              const h = value * k;
              y -= h;
              return <rect key={j} x={x} y={y} width={w} height={h - 1} rx="2" fill={color} />;
            })}
            <text x={x + w / 2} y={base + 16} textAnchor="middle" fontSize="10" fill="#5C6B69">{r.age}</text>
          </g>
        );
      })}
      <path d={path} fill="none" stroke="#122B2A" strokeWidth="1.5" strokeDasharray="4 3" strokeLinejoin="round" />
      <text x={x0 - 10} y={191} textAnchor="end" fontSize="10" fill="#5C6B69">Age</text>
    </svg>
  );
}
