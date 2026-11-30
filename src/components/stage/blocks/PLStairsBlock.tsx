"use client";

import { useMemo, useState } from "react";
import type { PLFigures, PLRowKey } from "@/data/types";
import { NumberField } from "@/components/common/NumberField";
import { PL_ROWS, computePL, formatAmount, ratio } from "@/lib/pl";
import { Rich } from "@/lib/text";

interface Props {
  title?: string;
  unit: string;
  figures: PLFigures;
  labels?: Partial<Record<PLRowKey, string>>;
  notes?: Partial<Record<PLRowKey, string>>;
  hide?: (keyof PLFigures)[];
  highlight?: PLRowKey[];
  editable?: (keyof PLFigures)[];
  taxRate?: number;
  caption?: string;
}

/**
 * P/Lの階段。上から順に引き算していく様子を、横向きの「滝」の図で見せる。
 * 利益の段は 0 から伸びる金色の棒、引く行は赤、足す行は青緑の棒で、
 * 棒の右端がそろって下へ降りていくので、どこで削られたかが目で分かる。
 * editable の行は入力欄になり、入れた数字に合わせて下の段がすべて動く。
 */
export function PLStairsBlock({ title, unit, figures, labels, notes, hide, highlight, editable, taxRate, caption }: Props) {
  const [values, setValues] = useState<PLFigures>(figures);
  const canEdit = (k: PLRowKey) => !!editable?.includes(k as keyof PLFigures);
  const changed = (Object.keys(figures) as (keyof PLFigures)[]).some((k) => values[k] !== figures[k]);

  const r = useMemo(() => {
    const base = computePL(values);
    if (editable && taxRate !== undefined) {
      const tax = Math.round(Math.max(0, base.pretax) * taxRate);
      return computePL({ ...values, tax });
    }
    return base;
  }, [values, editable, taxRate]);

  // 棒の位置を出すために、上から順に「その行のあとの残り」を追う
  const rows = useMemo(() => {
    let running = 0;
    return PL_ROWS.filter((row) => !(hide ?? []).includes(row.key as keyof PLFigures)).map((row) => {
      const amount = r[row.key];
      let from: number;
      let to: number;
      if (row.key === "sales") {
        from = 0;
        to = amount;
        running = amount;
      } else if (row.result) {
        from = 0;
        to = amount;
        running = amount;
      } else {
        const before = running;
        running = before + row.sign * amount;
        from = Math.min(before, running);
        to = Math.max(before, running);
      }
      return { ...row, amount, from, to };
    });
  }, [r, hide]);

  const scale = Math.max(1, ...rows.map((x) => x.to));
  const pct = (n: number) => `${(Math.max(0, n) / scale) * 100}%`;

  return (
    <div className="rounded-2xl border border-ink-900/10 bg-white/60 p-3.5 sm:p-5">
      {(title || unit) && (
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          {title && <p className="text-[14.5px] font-bold text-ink-900">{title}</p>}
          <p className="text-[11.5px] font-bold text-ink-500">単位：{unit}</p>
        </div>
      )}

      {editable && (
        <p className="mb-3 rounded-xl bg-lantern-200/60 px-3 py-2 text-[12.5px] font-bold leading-[1.7] text-ink-700">
          ✏️ 枠のある数字は書きかえられます。下の段がどう動くか、試してみてください。
        </p>
      )}

      <ol className="space-y-1.5 p-0">
        {rows.map((row) => {
          const label = labels?.[row.key] ?? row.label;
          const note = notes?.[row.key];
          const hl = highlight?.includes(row.key);
          const neg = row.amount < 0;
          const barColor = row.result
            ? neg
              ? "bg-coral-500"
              : "bg-gradient-to-r from-lantern-300 to-lantern-500"
            : row.key === "sales"
              ? "bg-ink-700/70"
              : row.sign < 0
                ? "bg-coral-400/80"
                : "bg-sea-400/90";
          return (
            <li
              key={row.key}
              className={`list-none rounded-xl px-3 py-2 ${
                row.result
                  ? `border ${hl ? "border-lantern-600 bg-lantern-200/70 shadow-glow-sm" : "border-lantern-500/40 bg-lantern-200/35"}`
                  : hl
                    ? "border border-coral-500/60 bg-coral-400/[0.12]"
                    : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`flex min-w-0 items-baseline leading-snug ${
                    row.result ? "text-[14.5px] font-extrabold text-ink-900" : "text-[13.5px] font-bold text-ink-700"
                  }`}
                >
                  {!row.result && row.key !== "sales" && (
                    <span
                      aria-hidden
                      className={`mr-1.5 inline-block w-3.5 shrink-0 text-center font-extrabold ${row.sign < 0 ? "text-coral-600" : "text-sea-600"}`}
                    >
                      {row.sign < 0 ? "−" : "＋"}
                    </span>
                  )}
                  {row.result && (
                    <span aria-hidden className="mr-1.5 inline-block w-3.5 shrink-0 text-center font-extrabold text-lantern-600">
                      ＝
                    </span>
                  )}
                  <span>{label}</span>
                </p>
                {canEdit(row.key) ? (
                  <NumberField
                    value={values[row.key as keyof PLFigures]}
                    unit={unit}
                    label={label}
                    onChange={(n) => setValues((v) => ({ ...v, [row.key]: n ?? 0 }))}
                  />
                ) : (
                  <p
                    className={`shrink-0 tabular-nums ${
                      row.result ? "text-[16px] font-extrabold" : "text-[14px] font-bold"
                    } ${neg ? "text-coral-600" : "text-ink-900"}`}
                  >
                    {formatAmount(row.amount)}
                    <span className="ml-0.5 text-[11px] font-bold text-ink-500">{unit}</span>
                  </p>
                )}
              </div>

              <div className="relative mt-1.5 h-2.5 rounded-full bg-ink-900/[0.06]" aria-hidden>
                <div
                  className={`absolute inset-y-0 rounded-full transition-[left,width] duration-500 ease-out motion-reduce:transition-none ${barColor}`}
                  style={{ left: pct(row.from), width: `max(3px, calc(${pct(row.to)} - ${pct(row.from)}))` }}
                />
              </div>

              {(note || (row.result && r.sales > 0)) && (
                <p className="mt-1 flex flex-wrap justify-between gap-x-3 text-[12px] leading-[1.6] text-ink-600">
                  <span>{note && <Rich text={note} />}</span>
                  {row.result && r.sales > 0 && (
                    <span className="shrink-0 font-bold tabular-nums text-ink-500">
                      売上の {ratio(row.amount, r.sales).toFixed(1)}%
                    </span>
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {editable && changed && (
        <div className="mt-3 text-center">
          <button
            type="button"
            onClick={() => setValues(figures)}
            className="rounded-full border border-ink-900/15 bg-white px-4 py-1.5 text-[12.5px] font-bold text-ink-700 hover:bg-paper-100"
          >
            ↺ もとの数字に戻す
          </button>
        </div>
      )}
      {editable && taxRate !== undefined && (
        <p className="mt-2 text-center text-[11.5px] text-ink-500">
          税金は、ここでは「税引前の利益の{Math.round(taxRate * 100)}%」で計算しています（本当の計算はもっと細かい）。
        </p>
      )}
      {caption && (
        <p className="mt-2 text-center text-[12.5px] font-bold text-ink-600">
          <Rich text={caption} />
        </p>
      )}
    </div>
  );
}
