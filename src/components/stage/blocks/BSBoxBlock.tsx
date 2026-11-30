"use client";

import { motion } from "framer-motion";
import type { BSGroup } from "@/data/types";
import { formatAmount } from "@/lib/pl";
import { Rich } from "@/lib/text";

const KIND: Record<BSGroup["kind"], { box: string; tag: string; dot: string }> = {
  asset: { box: "border-sky-500/60 bg-sky-400/[0.18]", tag: "text-sky-500", dot: "bg-sky-400" },
  liability: { box: "border-coral-500/60 bg-coral-400/[0.16]", tag: "text-coral-600", dot: "bg-coral-400" },
  equity: { box: "border-sea-500/60 bg-sea-400/[0.18]", tag: "text-sea-600", dot: "bg-sea-400" },
};

export const groupTotal = (g: BSGroup) => g.items.reduce((a, b) => a + b.value, 0);

function Column({
  heading,
  groups,
  highlight,
  unit,
  delay,
}: {
  heading: string;
  groups: BSGroup[];
  highlight?: string[];
  unit: string;
  delay: number;
}) {
  const total = groups.reduce((a, g) => a + groupTotal(g), 0);
  return (
    <div className="flex min-w-0 flex-col">
      <p className="mb-1.5 text-center text-[11.5px] font-bold leading-snug text-ink-600">{heading}</p>
      <motion.div
        className="flex h-[270px] flex-col gap-1 sm:h-[310px]"
        initial={{ opacity: 0, scaleY: 0.6 }}
        whileInView={{ opacity: 1, scaleY: 1 }}
        viewport={{ once: true }}
        style={{ transformOrigin: "bottom" }}
        transition={{ duration: 0.5, delay }}
      >
        {groups.map((g) => {
          const t = groupTotal(g);
          const k = KIND[g.kind];
          const hl = highlight?.includes(g.label);
          return (
            <div
              key={g.label}
              className={`flex min-h-[48px] flex-col justify-center rounded-xl border-2 px-2 py-1 text-center ${k.box} ${
                hl ? "ring-2 ring-lantern-500 ring-offset-1 ring-offset-paper-100" : ""
              }`}
              style={{ flexGrow: t, flexBasis: 0 }}
            >
              <p className={`text-[12.5px] font-extrabold leading-tight ${k.tag}`}>{g.label}</p>
              <p className="text-[14px] font-extrabold tabular-nums leading-tight text-ink-900">
                {formatAmount(t)}
                <span className="ml-0.5 text-[10.5px] font-bold text-ink-500">{unit}</span>
              </p>
              {g.note && <p className="mt-0.5 text-[10.5px] font-bold leading-tight text-ink-600">{g.note}</p>}
            </div>
          );
        })}
      </motion.div>
      <p className="mt-1.5 text-center text-[12.5px] font-extrabold tabular-nums text-ink-800">
        合計 {formatAmount(total)}
        <span className="ml-0.5 text-[10.5px] font-bold text-ink-500">{unit}</span>
      </p>
    </div>
  );
}

/**
 * B/Sの箱。左（資産）と右（負債・純資産）を、金額に比例した高さで積む。
 * 左右の合計は必ず同じなので、2本の柱の高さがそろう。下に内訳の一覧を出す。
 */
export function BSBoxBlock({
  title,
  unit,
  left,
  right,
  highlight,
  showItems = true,
  caption,
}: {
  title?: string;
  unit: string;
  left: BSGroup[];
  right: BSGroup[];
  highlight?: string[];
  showItems?: boolean;
  caption?: string;
}) {
  const groups = [...left, ...right];
  return (
    <div className="rounded-2xl border border-ink-900/10 bg-white/60 p-3 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
        {title && <p className="text-[14.5px] font-bold text-ink-900">{title}</p>}
        <p className="text-[11.5px] font-bold text-ink-500">単位：{unit}</p>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-1.5 sm:gap-3">
        <Column heading="左：お金の使い道" groups={left} highlight={highlight} unit={unit} delay={0} />
        <div className="flex items-center pt-5 font-display text-[22px] font-extrabold text-lantern-600" aria-hidden>
          ＝
        </div>
        <Column heading="右：お金の集め方" groups={right} highlight={highlight} unit={unit} delay={0.15} />
      </div>

      {showItems && (
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {groups
            .filter((g) => g.items.length > 1 || g.items[0]?.label !== g.label)
            .map((g) => (
              <div key={g.label} className="rounded-xl bg-white/75 px-3 py-2">
                <p className={`flex items-center gap-1.5 text-[12px] font-extrabold ${KIND[g.kind].tag}`}>
                  <span aria-hidden className={`inline-block h-2 w-2 rounded-full ${KIND[g.kind].dot}`} />
                  {g.label}
                </p>
                <dl className="mt-1 space-y-0.5">
                  {g.items.map((it) => (
                    <div key={it.label} className="flex justify-between gap-3 text-[13px] leading-[1.6]">
                      <dt className="text-ink-700">{it.label}</dt>
                      <dd className="m-0 shrink-0 font-bold tabular-nums text-ink-900">{formatAmount(it.value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
        </div>
      )}

      {caption && (
        <p className="mt-3 text-center text-[12.5px] font-bold leading-[1.7] text-ink-600">
          <Rich text={caption} />
        </p>
      )}
    </div>
  );
}
