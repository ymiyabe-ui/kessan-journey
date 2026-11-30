"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NumberField } from "@/components/common/NumberField";
import { Rich } from "@/lib/text";

interface Props {
  title?: string;
  question: string;
  given?: { label: string; value: string }[];
  answer: number;
  unit: string;
  tolerance?: number;
  decimals?: number;
  hint?: string;
  explanation: string;
}

/** 計算ドリル。数字を入れて答え合わせ。まちがえても何度でも入れ直せる（成績には数えない） */
export function DrillBlock({ title, question, given, answer, unit, tolerance = 0, decimals = 0, hint, explanation }: Props) {
  const [value, setValue] = useState<number | null>(null);
  const [result, setResult] = useState<"idle" | "ok" | "ng" | "shown">("idle");
  const [showHint, setShowHint] = useState(false);

  const shownAnswer = answer.toLocaleString("ja-JP", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const check = () => {
    if (value === null) return;
    setResult(Math.abs(value - answer) <= tolerance + 1e-9 ? "ok" : "ng");
  };
  const done = result === "ok" || result === "shown";

  return (
    <div className="rounded-2xl border-2 border-dashed border-sky-500/50 bg-sky-400/[0.08] p-4 sm:p-5">
      <p className="flex items-center gap-1.5 text-[11.5px] font-bold tracking-[0.12em] text-sky-500">
        <span aria-hidden>🧮</span>
        {title ?? "計算ドリル"}
      </p>
      <p className="mt-1.5 text-[15px] font-bold leading-[1.8] text-ink-900">
        <Rich text={question} />
      </p>

      {given && given.length > 0 && (
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-xl bg-white/70 px-3.5 py-2.5 text-[13.5px]">
          {given.map((g) => (
            <div key={g.label} className="contents">
              <dt className="font-bold text-ink-600">{g.label}</dt>
              <dd className="m-0 text-right font-bold tabular-nums text-ink-900">{g.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
        <NumberField
          value={value}
          onChange={(n) => {
            setValue(n);
            if (result === "ng") setResult("idle");
          }}
          unit={unit}
          label="あなたの答え"
          allowDecimal={decimals > 0}
          placeholder="答え"
          invalid={result === "ng"}
        />
        <button
          type="button"
          onClick={check}
          disabled={value === null || done}
          className="h-10 rounded-full bg-ink-900 px-5 text-[13.5px] font-bold text-lantern-300 disabled:opacity-40"
        >
          答え合わせ
        </button>
        {hint && !done && (
          <button
            type="button"
            onClick={() => setShowHint((s) => !s)}
            className="text-[12.5px] font-bold text-sky-500 underline-offset-4 hover:underline"
          >
            {showHint ? "ヒントを閉じる" : "ヒント"}
          </button>
        )}
      </div>

      {showHint && hint && !done && (
        <p className="mt-2 text-[13px] leading-[1.8] text-ink-700">
          💭 <Rich text={hint} />
        </p>
      )}

      <AnimatePresence>
        {result === "ng" && (
          <motion.div
            key="ng"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] font-bold text-coral-600"
            role="status"
          >
            もう少し。式を見直して、もう一度入れてみてください。
            <button
              type="button"
              onClick={() => setResult("shown")}
              className="text-[12.5px] text-ink-600 underline underline-offset-4"
            >
              答えを見る
            </button>
          </motion.div>
        )}
        {done && (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-xl border border-sea-500/50 bg-white/80 p-3.5"
            role="status"
          >
            <p className="text-[14px] font-extrabold text-sea-600">
              {result === "ok" ? "✓ 正解！" : "答え"}　{shownAnswer}
              {unit}
            </p>
            <p className="mt-1 text-[13.5px] leading-[1.85] text-ink-800">
              <Rich text={explanation} />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
