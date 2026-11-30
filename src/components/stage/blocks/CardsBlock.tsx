"use client";

import { motion } from "framer-motion";
import type { CardItem } from "@/data/types";
import { Rich } from "@/lib/text";

const TONE: Record<NonNullable<CardItem["tone"]>, { box: string; tag: string }> = {
  lantern: { box: "border-lantern-500/60 bg-lantern-200/40", tag: "text-lantern-600" },
  sea: { box: "border-sea-500/50 bg-sea-400/[0.12]", tag: "text-sea-600" },
  coral: { box: "border-coral-500/50 bg-coral-400/[0.12]", tag: "text-coral-600" },
  sky: { box: "border-sky-500/50 bg-sky-400/[0.12]", tag: "text-sky-500" },
};

/** 並べて見比べるカード（3つの表、C/Fの3区分 など）。スマホは縦、広い画面は横に並ぶ */
export function CardsBlock({ title, items, caption }: { title?: string; items: CardItem[]; caption?: string }) {
  const cols = items.length >= 3 ? "md:grid-cols-3" : items.length === 2 ? "md:grid-cols-2" : "";
  return (
    <div>
      {title && <p className="mb-3 text-center text-[14px] font-bold text-ink-900">{title}</p>}
      <div className={`grid gap-3 ${cols}`}>
        {items.map((it, i) => {
          const t = TONE[it.tone ?? "lantern"];
          return (
            <motion.div
              key={it.title}
              className={`rounded-2xl border p-4 ${t.box}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -6% 0px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="flex items-center gap-2.5">
                <span aria-hidden className="text-[28px] leading-none">
                  {it.emoji}
                </span>
                <div>
                  <h4 className="text-[15.5px] font-bold leading-snug text-ink-900">
                    <Rich text={it.title} />
                  </h4>
                  {it.sub && <p className={`text-[11.5px] font-bold ${t.tag}`}>{it.sub}</p>}
                </div>
              </div>
              <p className="mt-2.5 text-[14px] leading-[1.85] text-ink-800">
                <Rich text={it.text} />
              </p>
            </motion.div>
          );
        })}
      </div>
      {caption && (
        <p className="mt-2 text-center text-[12.5px] font-bold text-ink-600">
          <Rich text={caption} />
        </p>
      )}
    </div>
  );
}
