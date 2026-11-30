"use client";

import type { BridgeStep } from "@/data/types";
import { formatAmount } from "@/lib/pl";
import { Rich } from "@/lib/text";

export const bridgeEnd = (start: number, steps: BridgeStep[]) => steps.reduce((a, s) => a + s.value, start);

/**
 * お金の橋。始まりの数字に足し引きを重ね、終わりの数字に届くまでを、横向きの滝の図で見せる。
 * 始まりと終わりは 0 から伸びる金色の棒、足す行は青緑、引く行は赤。
 * 第3章（利益 → 営業CF、期首の現金 → 期末の現金）と、第5章の調整表で使う。
 */
export function BridgeBlock({
  title,
  unit,
  start,
  steps,
  end,
  caption,
}: {
  title?: string;
  unit: string;
  start: { label: string; value: number; note?: string };
  steps: BridgeStep[];
  end: { label: string; note?: string };
  caption?: string;
}) {
  let running = start.value;
  const rows = steps.map((s) => {
    const before = running;
    running += s.value;
    return { ...s, from: Math.min(before, running), to: Math.max(before, running) };
  });
  const endValue = running;
  const scale = Math.max(1, start.value, endValue, ...rows.map((r) => r.to));
  const pct = (n: number) => `${(Math.max(0, n) / scale) * 100}%`;
  const bar = (from: number, to: number, cls: string) => (
    <div className="relative mt-1.5 h-2.5 rounded-full bg-ink-900/[0.06]" aria-hidden>
      <div
        className={`absolute inset-y-0 rounded-full ${cls}`}
        style={{ left: pct(from), width: `max(3px, calc(${pct(to)} - ${pct(from)}))` }}
      />
    </div>
  );
  const total = (label: string, value: number, note?: string) => (
    <li className="list-none rounded-xl border border-lantern-500/50 bg-lantern-200/45 px-3 py-2">
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 text-[14.5px] font-extrabold leading-snug text-ink-900">{label}</p>
        <p className={`shrink-0 text-[16px] font-extrabold tabular-nums ${value < 0 ? "text-coral-600" : "text-ink-900"}`}>
          {formatAmount(value)}
          <span className="ml-0.5 text-[11px] font-bold text-ink-500">{unit}</span>
        </p>
      </div>
      {bar(0, value, "bg-gradient-to-r from-lantern-300 to-lantern-500")}
      {note && (
        <p className="mt-1 text-[12px] leading-[1.6] text-ink-600">
          <Rich text={note} />
        </p>
      )}
    </li>
  );

  return (
    <div className="rounded-2xl border border-ink-900/10 bg-white/60 p-3.5 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        {title && <p className="text-[14.5px] font-bold text-ink-900">{title}</p>}
        <p className="text-[11.5px] font-bold text-ink-500">単位：{unit}</p>
      </div>
      <ol className="space-y-1.5 p-0">
        {total(start.label, start.value, start.note)}
        {rows.map((r) => {
          const plus = r.value >= 0;
          return (
            <li key={r.label} className="list-none px-3 py-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="flex min-w-0 items-baseline text-[13.5px] font-bold leading-snug text-ink-700">
                  <span
                    aria-hidden
                    className={`mr-1.5 inline-block w-3.5 shrink-0 text-center font-extrabold ${plus ? "text-sea-600" : "text-coral-600"}`}
                  >
                    {plus ? "＋" : "−"}
                  </span>
                  <span>
                    {r.tag && (
                      <span className="mr-1.5 inline-block rounded-full bg-ink-900/[0.07] px-2 py-px align-[1px] text-[10.5px] font-extrabold text-ink-600">
                        {r.tag}
                      </span>
                    )}
                    {r.label}
                  </span>
                </p>
                <p className={`shrink-0 text-[14px] font-bold tabular-nums ${plus ? "text-sea-600" : "text-coral-600"}`}>
                  {plus ? "+" : "−"}
                  {formatAmount(Math.abs(r.value))}
                  <span className="ml-0.5 text-[11px] font-bold text-ink-500">{unit}</span>
                </p>
              </div>
              {bar(r.from, r.to, plus ? "bg-sea-400/90" : "bg-coral-400/80")}
              {r.note && (
                <p className="mt-1 text-[12px] leading-[1.6] text-ink-600">
                  <Rich text={r.note} />
                </p>
              )}
            </li>
          );
        })}
        {total(`＝ ${end.label}`, endValue, end.note)}
      </ol>
      {caption && (
        <p className="mt-2 text-center text-[12.5px] font-bold leading-[1.7] text-ink-600">
          <Rich text={caption} />
        </p>
      )}
    </div>
  );
}
