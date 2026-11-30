"use client";

import type { RatioRow } from "@/data/types";
import { formatAmount, formatPercent } from "@/lib/pl";
import { Rich } from "@/lib/text";

/** 値のある最初の列から最後の列への動き。良し悪しの向き（better）で色を決める */
function trend(row: RatioRow): { icon: string; label: string; cls: string } | null {
  const vals = row.values.filter((v): v is number => v !== null);
  if (vals.length < 2) return null;
  const first = vals[0];
  const last = vals[vals.length - 1];
  const diff = last - first;
  const pct = (row.unit ?? "%") === "%";
  const flat = pct ? Math.abs(diff) < 0.5 : Math.abs(diff) <= Math.abs(first) * 0.02;
  if (flat) return { icon: "→", label: "横ばい", cls: "text-ink-500" };
  const up = diff > 0;
  const good = row.better ? (row.better === "up") === up : null;
  const cls = good === null ? "text-ink-600" : good ? "text-sea-600" : "text-coral-600";
  return { icon: up ? "↗" : "↘", label: `${up ? "上がった" : "下がった"}${good === null ? "" : good ? "（よい向き）" : "（悪い向き）"}`, cls };
}

/**
 * 指標の表。列は期でも会社でもよい。値は figures.ts で計算して入れる（null は「—」）。
 * trend のときは右端に動きの矢印を出し、良し悪しの向き（better）で色を出し分ける
 * （periods の矢印は増減で色を決めるので、下がるのが良い指標には使えない）。
 */
export function RatiosBlock({
  title,
  columns,
  rows,
  trend: showTrend,
  caption,
}: {
  title?: string;
  columns: string[];
  rows: RatioRow[];
  trend?: boolean;
  caption?: string;
}) {
  return (
    <div className="rounded-2xl border border-ink-900/10 bg-white/60 p-3 sm:p-5">
      {title && <p className="mb-2 px-1 text-[14.5px] font-bold text-ink-900">{title}</p>}
      <table className="w-full border-collapse text-[13px] tabular-nums sm:text-[14px]">
        <thead>
          <tr>
            <th scope="col" className="sr-only">
              指標
            </th>
            {columns.map((c) => (
              <th
                key={c}
                scope="col"
                className="px-1 pb-1.5 text-right align-bottom text-[11.5px] font-bold leading-snug text-ink-500 sm:px-2"
              >
                {c}
              </th>
            ))}
            {showTrend && (
              <th scope="col" className="w-7 pb-1.5 text-center text-[11px] font-bold text-ink-500">
                <span className="sr-only">動き</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const t = showTrend ? trend(row) : null;
            const unit = row.unit ?? "%";
            return (
              <tr key={row.label} className={`border-t border-ink-900/10 ${row.strong ? "bg-lantern-200/50" : ""}`}>
                <th
                  scope="row"
                  className={`py-2 pl-1.5 pr-1 text-left leading-snug ${
                    row.strong ? "font-extrabold text-ink-900" : "font-bold text-ink-700"
                  }`}
                >
                  {row.label}
                  {row.formula && (
                    <span className="mt-0.5 block text-[10.5px] font-bold leading-snug text-ink-500 sm:text-[11px]">
                      {row.formula}
                    </span>
                  )}
                </th>
                {row.values.map((v, i) => (
                  <td
                    key={i}
                    className={`px-1 py-2 text-right align-top sm:px-2 ${
                      row.strong ? "font-extrabold" : "font-medium"
                    } ${v !== null && v < 0 ? "text-coral-600" : "text-ink-900"}`}
                  >
                    {v === null ? (
                      <span className="font-medium text-ink-500" aria-label="なし">
                        —
                      </span>
                    ) : unit === "%" ? (
                      // マイナスは formatAmount と同じく「−」で出す
                      v < 0 ? `−${formatPercent(-v)}` : formatPercent(v)
                    ) : (
                      formatAmount(v)
                    )}
                  </td>
                ))}
                {showTrend && (
                  <td className={`text-center align-top text-[15px] font-extrabold ${t?.cls ?? ""}`}>
                    {t && (
                      <>
                        <span aria-hidden>{t.icon}</span>
                        <span className="sr-only">{t.label}</span>
                      </>
                    )}
                  </td>
                )}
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
