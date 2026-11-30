"use client";

import type { PLFigures, PLMetric } from "@/data/types";
import { METRIC_LABEL, formatAmount, formatPercent, isPercentMetric, metricValue } from "@/lib/pl";
import { Rich } from "@/lib/text";

/** 最初の期から最後の期への動き。小さな動きは「横ばい」とみなす */
function trend(m: PLMetric, first: number, last: number): { icon: string; label: string; cls: string } {
  const diff = last - first;
  const flat = isPercentMetric(m) ? Math.abs(diff) < 0.5 : Math.abs(diff) <= Math.abs(first) * 0.02;
  if (flat) return { icon: "→", label: "横ばい", cls: "text-ink-500" };
  return diff > 0
    ? { icon: "↗", label: "増えた", cls: "text-sea-600" }
    : { icon: "↘", label: "減った", cls: "text-coral-600" };
}

/**
 * 何期分かを横に並べる表。数字は P/L のもとの数字から計算する（段の差引が必ず合う）。
 * スマホでも読めるよう、列は期の数だけにして、右端に動きの矢印を添える。
 */
export function PeriodsBlock({
  title,
  unit,
  columns,
  figures,
  rows,
  caption,
}: {
  title?: string;
  unit: string;
  columns: string[];
  figures: PLFigures[];
  rows: { metric: PLMetric; label?: string; strong?: boolean }[];
  caption?: string;
}) {
  return (
    <div className="rounded-2xl border border-ink-900/10 bg-white/60 p-3 sm:p-5">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
        {title && <p className="text-[14.5px] font-bold text-ink-900">{title}</p>}
        <p className="text-[11.5px] font-bold text-ink-500">単位：{unit}（率は％）</p>
      </div>
      <table className="w-full border-collapse text-[13px] tabular-nums sm:text-[14px]">
        <thead>
          <tr>
            <th scope="col" className="sr-only">
              項目
            </th>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-1 pb-1.5 text-right text-[11.5px] font-bold text-ink-500 sm:px-2">
                {c}
              </th>
            ))}
            <th scope="col" className="w-7 pb-1.5 text-center text-[11px] font-bold text-ink-500">
              <span className="sr-only">動き</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const vals = figures.map((f) => metricValue(f, row.metric));
            const t = trend(row.metric, vals[0], vals[vals.length - 1]);
            const pctRow = isPercentMetric(row.metric);
            return (
              <tr
                key={row.metric + (row.label ?? "")}
                className={`border-t border-ink-900/10 ${row.strong ? "bg-lantern-200/50" : ""}`}
              >
                <th
                  scope="row"
                  className={`py-2 pl-1.5 pr-1 text-left leading-snug ${
                    row.strong ? "font-extrabold text-ink-900" : "font-bold text-ink-700"
                  } ${pctRow ? "text-[12px]" : ""}`}
                >
                  {row.label ?? METRIC_LABEL[row.metric]}
                </th>
                {vals.map((v, i) => (
                  <td
                    key={i}
                    className={`px-1 py-2 text-right sm:px-2 ${row.strong ? "font-extrabold" : "font-medium"} ${
                      pctRow ? "text-ink-600" : "text-ink-900"
                    } ${v < 0 ? "text-coral-600" : ""}`}
                  >
                    {pctRow ? formatPercent(v) : formatAmount(v)}
                  </td>
                ))}
                <td className={`text-center text-[15px] font-extrabold ${t.cls}`}>
                  <span aria-hidden>{t.icon}</span>
                  <span className="sr-only">{t.label}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {caption && (
        <p className="mt-2 text-center text-[12.5px] font-bold leading-[1.7] text-ink-600">
          <Rich text={caption} />
        </p>
      )}
    </div>
  );
}
