import type { ExplainScene } from "@/data/types";
import { NORMALIZATION_47, SGA_47, sum } from "../../company";
import {
  NORMAL_BRIDGE,
  NORMAL_GAP,
  NORMAL_OPERATING,
  OFFICER_PAY_DIFF,
  OPERATING_47,
  OP_MARGIN_BOOK,
  OP_MARGIN_NORMAL,
  OWNER_EXPENSES,
  PAN,
  PAN_NORMAL,
  PAN_OPERATING_LOW,
  PRETAX_47,
  NET_47,
  SGA_ROWS,
} from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct1 = (n: number) => `${n.toFixed(1)}%`;
const N = NORMALIZATION_47;

/** 核心① なぜ利益を直すのか */
export const explainNormal: ExplainScene = {
  kind: "explain",
  id: "s5-normal",
  eyebrow: "核心① ／ なぜ利益を直すのか",
  title: "決算書の利益は、社長がいる前提の利益",
  blocks: [
    {
      type: "p",
      text: `第1章のクイズに出てきた、町のパン屋さんを思い出してください。売上${fmt(PAN.sales)}万円、販管費${fmt(PAN.sga)}万円で、営業利益は${fmt(PAN.operating)}万円でした。この販管費の中に、店主が自分に払う報酬が${fmt(PAN.ownerPay)}万円入っていたとします。`,
    },
    {
      type: "compare",
      left: {
        label: `店主の報酬 ${fmt(PAN.ownerPay)}万円`,
        emoji: "🥐",
        items: [`販管費 ${fmt(PAN.sga)}万円`, `営業利益 ${fmt(PAN.operating)}万円`],
        note: "今の決算書",
      },
      right: {
        label: `店主の報酬 ${fmt(PAN.ownerPayLow)}万円なら`,
        emoji: "🥐",
        items: [
          `販管費 ${fmt(PAN.sga - (PAN.ownerPay - PAN.ownerPayLow))}万円`,
          `営業利益 ${fmt(PAN_OPERATING_LOW)}万円`,
        ],
        note: "同じお店の、別の決算書",
      },
      caption: "お客もパンも同じ。変わったのは、店主が自分にいくら払ったかだけ",
    },
    {
      type: "p",
      text: "中小企業では、社長がそのまま会社の持ち主です。もうけを会社に残すか、自分の報酬として受け取るかを、社長が決められます。だから**決算書の利益は、社長の決め方しだいで大きくも小さくも見える**のです。悪いことではありません。ただ、会社を買う人にとって大事なのは、**自分のもとで、ふつうに続けたら毎年いくら残るか**です。",
    },
    {
      type: "formula",
      parts: [
        { label: "決算書の営業利益", sub: `${fmt(PAN.operating)}万円` },
        { label: "店主の報酬との差", sub: `${fmt(PAN.ownerPay)} − ${fmt(PAN.managerPay)} ＝ ${fmt(PAN.ownerPay - PAN.managerPay)}万円` },
        { label: "ふだん稼ぐ力", sub: `${fmt(PAN_NORMAL)}万円` },
      ],
      ops: ["＋", "＝"],
      caption: `店主が引退して、雇った店長（報酬${fmt(PAN.managerPay)}万円）に任せる場合`,
    },
    {
      type: "callout",
      tone: "point",
      title: "正常収益力 ＝ ふだん稼ぐ力",
      text: "一度きりのものや、社長がいる前提のものを直して出した「買い手のもとで、ふつうに続けたときの毎年のもうけ」を、**正常収益力**と呼びます。言いかえれば、**ふだん稼ぐ力**です。",
    },
    {
      type: "cards",
      title: "直すのは、3種類",
      items: [
        {
          emoji: "🏞️",
          title: "一度きりのもの",
          sub: "第1章の土地の売却益など",
          text: "毎年は起きない損益を除く。",
          tone: "lantern",
        },
        {
          emoji: "👔",
          title: "社長がいる前提のもの",
          sub: "社長の報酬・会社の車など",
          text: "後任に払う報酬との差や、買い手のもとでは要らない経費を直す。",
          tone: "sea",
        },
        {
          emoji: "📜",
          title: "決算書に載っていない費用",
          sub: "退職金の約束など",
          text: "本当は毎年かかっているのに、決算書に出ていない費用を入れる。",
          tone: "coral",
        },
      ],
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、直すのか",
      text: "会社の値段は、ふだん稼ぐ力の数年分をもとに考えることがよくあります（第1章）。決算書のままでは、社長の報酬が多い会社ほど安く、一度きりのもうけがある会社ほど高く見えてしまいます。**直して、はじめて会社の本当の力で値段の話ができる**のです。",
    },
    {
      type: "callout",
      tone: "warn",
      title: "直すのは、上にも下にも",
      text: "直すと利益が増えるものばかりではありません。載っていない費用を入れれば、利益は減ります。**売り手に都合のよい直しだけを選ぶと、買い手が会社の中身を調べたとき（DD）に、必ず見抜かれます**。",
    },
    {
      type: "mentor",
      text: "直すのは、数字を良く見せるためじゃない。社長がいなくなったあとの会社の姿を、正しく映すためだよ。",
    },
  ],
};

/** 核心② 販管費を、買い手の目で一行ずつ */
export const explainSga: ExplainScene = {
  kind: "explain",
  id: "s5-sga",
  eyebrow: "核心② ／ 販管費を読み直す",
  title: "販管費を、買い手の目で一行ずつ",
  blocks: [
    {
      type: "p",
      text: `かわせみ精工の第47期の販管費は${fmt(sum(SGA_47))}万円。社長に見せてもらった内訳を、「決算書」と「買い手のもとで」の2列に並べます。`,
    },
    {
      type: "ratios",
      title: "第47期の販管費（単位：万円）",
      columns: ["決算書", "買い手のもとで"],
      rows: SGA_ROWS,
      trend: true,
      caption: "右端の矢印：青緑は利益が増える向き、赤は利益が減る向き",
    },
    {
      type: "callout",
      tone: "point",
      title: "社長の報酬は、全部は足し戻さない",
      text: `社長が引退しても、会社を回す人は要ります。あおさぎ機工は、部長クラスの役員を社長として送る考えで、その報酬は年${fmt(N.successorPay)}万円の見込みです。だから直すのは、**${fmt(SGA_47.officerPay)}万円と${fmt(N.successorPay)}万円の差の${fmt(OFFICER_PAY_DIFF)}万円だけ**。全部を足し戻すと、社長のいない会社を、誰も回していないことになってしまいます。`,
    },
    {
      type: "callout",
      tone: "example",
      title: "社長のための経費",
      text: `会社名義の車（年${fmt(N.ownerCar)}万円）は、社長が通勤にも休みの日にも使っています。昔からのゴルフ仲間との付き合い（年${fmt(N.ownerEntertainment)}万円）も、会社の仕事とは言いにくい費用です。どちらも、**社長が引退すれば、買い手のもとでは要らなくなる**ので、足し戻します。営業の車の分（${fmt(SGA_47.vehicle - N.ownerCar)}万円）と、取引先との付き合いの交際費（${fmt(SGA_47.entertainment - N.ownerEntertainment)}万円）は、これからも要るので残します。`,
    },
    {
      type: "callout",
      tone: "warn",
      title: "載っていない費用は、入れる",
      text: `社員の退職金は、先代が作った規程で約束しています。でも、かわせみ精工は**辞める人が出た年に、払った分を費用にしているだけ**（第47期は辞めた人がいないので、ゼロ）。社員が1年働くごとに約束の額は増えていくのに、その増え分（年${fmt(N.retirementAccrual)}万円ほど）は、決算書のどこにも出ていません。買い手のもとでも毎年かかる費用なので、入れます。利益が**減る**向きの直しです。`,
    },
    {
      type: "mentor",
      mood: "smile",
      text: "上がる直しも、下がる直しも、一行ずつ「なぜ」を言えること。それが、買い手に信じてもらえる調整表だよ。",
    },
  ],
};

/** 核心③ 決算書の利益から、正常収益力へ */
export const explainBridge: ExplainScene = {
  kind: "explain",
  id: "s5-bridge",
  eyebrow: "核心③ ／ 正常収益力を出す",
  title: "決算書の利益から、正常収益力へ",
  blocks: [
    {
      type: "p",
      text: `では、決算書の利益から、ふだん稼ぐ力まで、一本の橋でつないでみましょう。出発点は、第3章でお金の橋を架けたときと同じ、税引前当期純利益の${fmt(PRETAX_47)}万円です。`,
    },
    {
      type: "bridge",
      title: "かわせみ精工 第47期の、正常収益力の橋",
      unit: "万円",
      start: NORMAL_BRIDGE.start,
      steps: NORMAL_BRIDGE.steps,
      end: NORMAL_BRIDGE.end,
      caption: "札は、直した理由（一度きり・本業の外・社長・載っていない）",
    },
    {
      type: "drill",
      question: "決算書の営業利益から、**正常収益力**を計算してください。",
      given: [
        { label: "営業利益（決算書）", value: `${fmt(OPERATING_47)}万円` },
        { label: "社長の報酬（今）", value: `${fmt(SGA_47.officerPay)}万円` },
        { label: "後任に払う見込みの報酬", value: `${fmt(N.successorPay)}万円` },
        { label: "社長のための経費（車・私的な付き合い）", value: `${fmt(OWNER_EXPENSES)}万円` },
        { label: "退職金の約束の増え分（載っていない費用）", value: `${fmt(N.retirementAccrual)}万円` },
      ],
      answer: NORMAL_OPERATING,
      unit: "万円",
      hint: "報酬の差と、社長のための経費は足します。載っていない費用は引きます。",
      explanation: `${fmt(OPERATING_47)} ＋（${fmt(SGA_47.officerPay)} − ${fmt(N.successorPay)}）＋ ${fmt(OWNER_EXPENSES)} − ${fmt(N.retirementAccrual)} ＝ **${fmt(NORMAL_OPERATING)}万円**。決算書の営業利益より${fmt(NORMAL_GAP)}万円大きく、営業利益率にすると${pct1(OP_MARGIN_BOOK)}から${pct1(OP_MARGIN_NORMAL)}になります。`,
    },
    {
      type: "callout",
      tone: "point",
      title: "正常収益力は、営業利益の段で出す",
      text: `当期純利益（${fmt(NET_47)}万円）や税引前当期純利益（${fmt(PRETAX_47)}万円）には、一度きりのもうけや、借入の利息が混ざっています。M&Aでいちばん見るのは本業のもうけなので、ここでは**営業利益の段まで戻ってから**、社長がいる前提を直しました。借入の利息を外したのは、会社を買ったあと、借入を借り換えるか、返してしまうかを決めるのは買い手だからです。`,
    },
    {
      type: "callout",
      tone: "warn",
      title: "本当は、3期分を直して並べる",
      text: "ここでは直前期だけを直しましたが、実際には3期分を同じように直して並べ、ふだん稼ぐ力が続いているかを確かめます。1年だけでは、たまたま良かった年かもしれないからです（第4章の「過去の自分と比べる」と同じ考え方です）。",
    },
    {
      type: "mentor",
      mood: "proud",
      text: `決算書の税引前の利益は${fmt(PRETAX_47)}万円、ふだん稼ぐ力は${fmt(NORMAL_OPERATING)}万円。数字は近くても、中身はまったく別ものだよ。`,
    },
  ],
};
