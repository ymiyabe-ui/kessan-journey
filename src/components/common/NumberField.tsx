"use client";

import { useEffect, useState } from "react";

/**
 * 数字の入力欄。3桁カンマで見せ、末尾に単位を出す。
 * allowDecimal なら小数点も受ける（率の計算ドリル用）。
 */
export function NumberField({
  value,
  onChange,
  unit,
  label,
  allowDecimal = false,
  placeholder,
  className = "",
  invalid = false,
}: {
  value: number | null;
  onChange: (n: number | null) => void;
  unit: string;
  label: string;
  allowDecimal?: boolean;
  placeholder?: string;
  className?: string;
  invalid?: boolean;
}) {
  const fmt = (n: number | null) =>
    n === null ? "" : n.toLocaleString("ja-JP", { maximumFractionDigits: allowDecimal ? 4 : 0 });
  const [text, setText] = useState(fmt(value));

  // 外から値が変わった（「もとに戻す」など）ときは表示を合わせる
  useEffect(() => {
    const parsed = parse(text);
    if (parsed !== value) setText(fmt(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  function parse(t: string): number | null {
    const half = t.replace(/[０-９．]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/[,，\s]/g, "");
    if (half === "" || half === ".") return null;
    const n = Number(half);
    return Number.isFinite(n) ? n : null;
  }

  return (
    <label className={`inline-flex items-center gap-1 ${className}`}>
      <span className="sr-only">{label}</span>
      <input
        type="text"
        inputMode={allowDecimal ? "decimal" : "numeric"}
        autoComplete="off"
        value={text}
        placeholder={placeholder}
        aria-invalid={invalid || undefined}
        onChange={(e) => {
          const pattern = allowDecimal ? /[^0-9０-９.．,，]/g : /[^0-9０-９,，]/g;
          const raw = e.target.value.replace(pattern, "");
          const n = parse(raw);
          // 入力中はカンマを打ち直さない。確定（blur）でそろえる
          setText(raw);
          onChange(n);
        }}
        onFocus={(e) => e.currentTarget.select()}
        onClick={(e) => e.currentTarget.select()}
        onBlur={() => setText(fmt(parse(text)))}
        className={`h-10 w-[6.5em] rounded-xl border-2 bg-white px-2.5 text-right text-[15px] font-bold tabular-nums text-ink-900 focus:outline-none ${
          invalid ? "border-coral-500" : "border-lantern-500/60 focus:border-lantern-600"
        }`}
      />
      <span className="text-[12.5px] font-bold text-ink-600">{unit}</span>
    </label>
  );
}
