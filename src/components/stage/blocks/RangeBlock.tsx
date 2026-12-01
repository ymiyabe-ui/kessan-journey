"use client";

import type { RangeRow } from "@/data/types";
import { formatAmount } from "@/lib/pl";
import { Rich } from "@/lib/text";

const BAR: Record<NonNullable<RangeRow["tone"]>, string> = {
  sea: "bg-sea-500",
  lantern: "bg-lantern-500",
  coral: "bg-coral-500",
  sky: "bg-sky-500",
};

/** 目盛りの短い書き方（万円）：5,000万・1億・1.5億 */
const tickLabel = (v: number) => (v >= 10000 ? `${v / 10000}億` : `${v.toLocaleString("ja-JP")}万`);

/**
 * 値段の幅の帯（方法ごとの低め〜高めを、同じ目盛りの横棒で並べる）。
 * 目印（markers）は各行を貫く縦の点線、伝える幅（band）は各行の後ろの色の帯で出し、凡例を下に置く。
 * 目盛りは、すべての値が入るように 5,000 刻みで、少しゆとりを持たせて決める。第6章で使う。
 */
export function RangeBlock({
  title,
  unit,
  rows,
  markers = [],
  band,
  caption,
}: {
  title?: string;
  unit: string;
  rows: RangeRow[];
  markers?: { label: string; value: number }[];
  band?: { label: string; low: number; high: number };
  caption?: string;
}) {
  const values = [
    ...rows.flatMap((r) => [r.low, r.high]),
    ...markers.map((m) => m.value),
    ...(band ? [band.low, band.high] : []),
  ];
  const step = 5000;
  const min = Math.max(0, Math.floor((Math.min(...values) * 0.95) / step) * step);
  const max = Math.ceil((Math.max(...values) * 1.05) / step) * step;
  const pos = (v: number) => ((v - min) / (max - min)) * 100;
  const ticks: number[] = [];
  for (let v = min; v <= max; v += step) ticks.push(v);

  const amount = (low: number, high: number) =>
    low === high ? formatAmount(low) : `${formatAmount(low)}〜${formatAmount(high)}`;

  return (
    <div className="rounded-2xl border border-ink-900/10 bg-white/60 p-3.5 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        {title && <p className="text-[14.5px] font-bold text-ink-900">{title}</p>}
        <p className="text-[11.5px] font-bold text-ink-500">単位：{unit}</p>
      </div>

      <ul className="space-y-3 p-0">
        {rows.map((r) => {
          const point = r.low === r.high;
          const bar = BAR[r.tone ?? "sea"];
          return (
            <li key={r.label} className="list-none">
              <div className="flex items-start justify-between gap-2">
                <p className="min-w-0 text-[13.5px] font-bold leading-snug text-ink-800">
                  {r.label}
                  {r.sub && <span className="mt-0.5 block text-[11px] font-bold leading-snug text-ink-500">{r.sub}</span>}
                </p>
                <p className="shrink-0 text-[13.5px] font-extrabold tabular-nums text-ink-900">
                  {amount(r.low, r.high)}
                  <span className="ml-0.5 text-[11px] font-bold text-ink-500">{unit}</span>
                </p>
              </div>
              <div className="relative mt-1.5 h-4 rounded-full bg-ink-900/[0.05]" aria-hidden>
                {band && (
                  <div
                    className="absolute inset-y-0 bg-lantern-300/50"
                    style={{ left: `${pos(band.low)}%`, width: `${pos(band.high) - pos(band.low)}%` }}
                  />
                )}
                {markers.map((m) => (
                  <div
                    key={m.label}
                    className="absolute -inset-y-1 border-l-2 border-dashed border-coral-500"
                    style={{ left: `${pos(m.value)}%` }}
                  />
                ))}
                {point ? (
                  <div
                    className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white ${bar}`}
                    style={{ left: `${pos(r.low)}%` }}
                  />
                ) : (
                  <div
                    className={`absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full ${bar}`}
                    style={{ left: `${pos(r.low)}%`, width: `max(6px, ${pos(r.high) - pos(r.low)}%)` }}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {/* 目盛り */}
      <div className="relative mt-2 h-4 text-[10.5px] font-bold tabular-nums text-ink-500" aria-hidden>
        {ticks.map((t, i) => (
          <span
            key={t}
            className={`absolute top-0 whitespace-nowrap ${
              i === 0 ? "" : i === ticks.length - 1 ? "-translate-x-full" : "-translate-x-1/2"
            }`}
            style={{ left: `${pos(t)}%` }}
          >
            {tickLabel(t)}
          </span>
        ))}
      </div>

      {/* 凡例 */}
      {(band || markers.length > 0) && (
        <div className="mt-3 space-y-1 border-t border-ink-900/10 pt-2.5 text-[12px] font-bold leading-snug text-ink-700">
          {band && (
            <p className="flex items-center gap-2">
              <span aria-hidden className="inline-block h-3 w-5 shrink-0 rounded-sm bg-lantern-300/70" />
              <span>
                {band.label}：{amount(band.low, band.high)}
                {unit}
              </span>
            </p>
          )}
          {markers.map((m) => (
            <p key={m.label} className="flex items-center gap-2">
              <span aria-hidden className="flex h-3.5 w-5 shrink-0 justify-center">
                <span className="h-full border-l-2 border-dashed border-coral-500" />
              </span>
              <span>
                {m.label}：{formatAmount(m.value)}
                {unit}
              </span>
            </p>
          ))}
        </div>
      )}

      {caption && (
        <p className="mt-2 text-center text-[12.5px] font-bold leading-[1.7] text-ink-600">
          <Rich text={caption} />
        </p>
      )}
    </div>
  );
}
