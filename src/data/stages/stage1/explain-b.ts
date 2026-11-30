import type { ExplainScene } from "@/data/types";
import { KAWASEMI_PL_LIST, PERIODS, LAND_SALE } from "../../company";

/** 核心④ 1年でなく、3期を並べて読む */
export const explainPeriods: ExplainScene = {
  kind: "explain",
  id: "s1-periods",
  eyebrow: "核心④ ／ 3期を並べる",
  title: "1年だけでなく、3期を並べて読む",
  blocks: [
    {
      type: "p",
      text: "決算書を3期分もらうのには、理由があります。1年分だけでは、それが「いつもの年」なのか「たまたまの年」なのかが分からないからです。かわせみ精工の3期を、横に並べてみましょう。",
    },
    {
      type: "periods",
      title: "かわせみ精工の3期のP/L",
      unit: "万円",
      columns: [...PERIODS],
      figures: KAWASEMI_PL_LIST,
      rows: [
        { metric: "sales" },
        { metric: "gross", label: "粗利" },
        { metric: "grossMargin" },
        { metric: "operating", strong: true },
        { metric: "operatingMargin" },
        { metric: "ordinary" },
        { metric: "extraGain" },
        { metric: "net", strong: true },
      ],
      caption: "右端の矢印は、第45期から第47期への動き",
    },
    {
      type: "p",
      text: "並べると、景色が変わります。当期純利益は651万円 → 686万円 → 1,260万円と、**ほぼ倍**。でも、本業のもうけ（営業利益）は1,190万円 → 1,210万円 → 1,200万円と、**ずっと横ばい**です。",
    },
    {
      type: "callout",
      tone: "example",
      title: "もう一つの発見",
      text: "売上は2億7,000万円から3億円へ**伸びている**のに、営業利益は増えていません。粗利率が27% → 26% → 25%と、**少しずつ下がっている**からです。材料の値上がりを、まだ売値に乗せきれていないのかもしれません。数字が出した「なぜ？」は、社長に聞いて確かめます。",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、3期を並べるの？",
      text: "1年だけの数字は、写真1枚。3期並べると、**流れ**が見えます。伸びているのか、横ばいか、たまたまか。買い手は過去の流れから「これから」を予想するので、流れが読めないと、値段の話ができないのです。",
    },
    {
      type: "mentor",
      mood: "proud",
      text: "社長の「過去最高」は、いちばん下の段ではたしかに本当。でも、**本業の力は3年間ずっと同じ**。これが、決算書が教えてくれた事実だよ。",
    },
  ],
};

/** 核心⑤ なぜM&Aでは「ふだん稼ぐ力」を見るのか */
export const explainWhy: ExplainScene = {
  kind: "explain",
  id: "s1-why",
  eyebrow: "核心⑤ ／ いちばん大事な「なぜ」",
  title: "なぜ、M&Aでは「続くもうけ」を見るのか",
  blocks: [
    {
      type: "p",
      text: "最後に、根っこの「なぜ？」に踏み込みましょう。なぜ買い手は、当期純利益ではなく、本業のもうけを見るのでしょうか。",
    },
    {
      type: "p",
      text: "会社を買うということは、**これから毎年生まれるもうけを、まとめて先に買う**ということです。中小企業のM&Aでは、値段の目安を「会社が持っているもの」に「ふだんのもうけの数年分」を足して考えることがよくあります。",
    },
    {
      type: "formula",
      parts: [
        { label: "持っているもの", sub: "B/Sから（第2章）" },
        { label: "ふだんのもうけ × 数年分", sub: "P/Lから（第5章）" },
        { label: "値段の目安", sub: "第6章" },
      ],
      ops: ["＋", "＝"],
      caption: "中小企業のM&Aでよく使う考え方。くわしくは第6章で。",
    },
    {
      type: "chain",
      title: "一度きりのもうけを入れて、値段をつけると",
      nodes: [
        { emoji: "🏞️", label: `土地の売却益${LAND_SALE.gain}万円を、「毎年のもうけ」に入れてしまう` },
        { emoji: "🎈", label: "ふだんのもうけが、実際より大きく見える" },
        { emoji: "💴", label: "その数年分で値段をつけるので、値段の目安が高すぎる" },
        { emoji: "🔍", label: "買い手が会社の中身を調べたとき（DD）に、見抜かれる" },
        { emoji: "💔", label: "値下げの交渉になり、社長の信頼も失う", tone: "bad" },
      ],
    },
    {
      type: "callout",
      tone: "why",
      title: "だから、「分けて」読む",
      text: "**続くもうけ**と**一度きりのもうけ**を分けて読むのは、買い手のためだけではありません。最初に正しい目安を伝えておけば、あとで値段が崩れて社長をがっかりさせずに済みます。**分けて読むことは、売り手の社長を守ること**でもあるのです。",
    },
    {
      type: "callout",
      tone: "point",
      title: "この先の章で",
      text: "中小企業の決算書は、反対に、社長の報酬や個人的な経費のせいで、本業のもうけが**小さく**見えていることもあります。それを直して「ふだん稼ぐ力」を出すのが第5章。今日の「分けて読む」は、その入口です。",
    },
    {
      type: "mentor",
      mood: "smile",
      text: "ここまでで、P/Lの読み方の芯はつかめたはず。次は、今日出てきた言葉に、きちんと名前をつけておこう。",
    },
  ],
};
