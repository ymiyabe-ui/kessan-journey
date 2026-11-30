import type { ClearInfo, Stage } from "@/data/types";

/**
 * まだ本編のない章。地図とステージ詳細で「準備中」として紹介だけ出す。
 * 本編を書いたら、stageN/ を作って index.ts の STAGES で差し替える。
 */
const placeholderClear: ClearInfo = {
  perspective: { icon: "✨", name: "", tagline: "", description: "", checks: [] },
  mentor: [],
  teaser: "",
};

function coming(s: Omit<Stage, "status" | "scenes" | "clear" | "termKeys">): Stage {
  return { ...s, status: "coming", scenes: [], clear: placeholderClear, termKeys: [] };
}

export const stage4Coming = coming({
  id: 4,
  title: "会社の健康診断",
  subtitle: "収益性・安全性・成長性",
  theme: "経営分析の指標",
  icon: "🩺",
  accent: "#ff8c7c",
  blurb:
    "粗利率はなぜ下がったのか。借入に耐える体力はあるか。かわせみ精工の3期を、代表的な指標で健康診断し、買い手候補の会社とも見比べます。",
  goals: ["収益性・安全性・成長性の代表的な指標を計算し、意味が言える", "3期の並びから、会社の変化を読める"],
  minutes: 25,
  termPreview: ["粗利率", "営業利益率", "自己資本比率", "流動比率", "増収率"],
});

export const stage5Coming = coming({
  id: 5,
  title: "M&Aの目で読み直す",
  subtitle: "正常収益力と、決算書に載らないもの",
  theme: "正常収益力・EBITDA・簿外債務",
  icon: "🔍",
  accent: "#d6bb7e",
  blurb:
    "社長の報酬、私的に使っている車、一度きりの売却益。決算書の利益を「ふだん稼ぐ力」に直し、決算書に載っていない借金や社長の個人保証まで、買い手の目で読み直します。",
  goals: ["正常収益力の調整（役員報酬・私的な経費・一度きりの損益）ができる", "簿外債務と個人保証が、なぜ大事かを説明できる"],
  minutes: 25,
  termPreview: ["正常収益力", "EBITDA", "簿外債務", "個人保証"],
});

export const stage6Coming = coming({
  id: 6,
  title: "値段をつける",
  subtitle: "時価純資産＋営業権・倍率・DCF",
  theme: "中小企業の企業価値評価",
  icon: "🏷️",
  accent: "#ffd67c",
  blurb:
    "土地の今の値段、機械の値打ち、保険の解約返戻金。B/Sを今の値段に直し、ふだん稼ぐ力の数年分を足して、かわせみ精工の値段を「幅」で出します。",
  goals: ["時価純資産＋営業権の考え方で、値段の目安を出せる", "倍率やDCFの考え方と、値段を幅で出す理由が言える"],
  minutes: 25,
  termPreview: ["時価純資産", "営業権", "類似会社比較法", "DCF法"],
});

export const finalComing = coming({
  id: 7,
  title: "買い手に説明する",
  subtitle: "3期の決算書を、3分で語る",
  theme: "総合ケース",
  icon: "🤝",
  accent: "#ffc247",
  final: true,
  blurb:
    "かわせみ精工の3期分の決算書を通しで読み、買い手の候補に、会社の状態と値段の幅を3分で説明します。6つの章で身につけた目を、すべて使う最終ステージです。",
  goals: ["3期の決算書から、会社の状態と値段の幅を3分で説明できる"],
  minutes: 30,
  termPreview: [],
});
