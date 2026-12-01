import type { ExplainScene } from "@/data/types";
import { MARKET_VALUE_47, RETIREMENT_OBLIGATION_47 } from "../../company";
import { formatManYen } from "../../../lib/pl";
import {
  CASH_47,
  DCF_EX,
  DCF_EX_NOW,
  DEBT_47,
  EBITDA_BOOK_47,
  EBITDA_NORMAL_47,
  EV_HIGH,
  EV_LOW,
  LOI_PRICE,
  MULTIPLE_BRIDGE,
  MULTIPLE_HIGH,
  MULTIPLE_LOW,
  MULTIPLE_PRICE_HIGH,
  MULTIPLE_PRICE_LOW,
  OWNER_RULE_PRICE,
  PROPOSED_HIGH,
  PROPOSED_LOW,
  RANGE_ROWS,
} from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct0 = (r: number) => `${Math.round(r * 100)}%`;
/** 「1億〜1億5,000万円」のように、幅を本文用に書く */
const manRange = (low: number, high: number) => `${formatManYen(low).replace("万円", "万").replace(/円$/, "")}〜${formatManYen(high)}`;

/** 核心④ 倍率法（類似会社比較法） */
export const explainMultiple: ExplainScene = {
  kind: "explain",
  id: "s6-multiple",
  eyebrow: "核心④ ／ 類似会社比較法",
  title: "相場で見る：EBITDAの何倍か",
  blocks: [
    {
      type: "p",
      text: "二つ目の見方は、相場です。家の値段を考えるとき、近くで似た家がいくらで売れたかを調べますよね。会社も同じで、**似た会社が、利益の何倍の値段をつけられているか**を借りてきます。これを**類似会社比較法**（倍率法、マルチプル法）と呼びます。中小企業のM&Aでは、利益の物差しに第5章のEBITDAを使う方法が、よく使われます。",
    },
    {
      type: "formula",
      parts: [
        { label: "直したEBITDA", sub: `${fmt(EBITDA_NORMAL_47)}万円（第5章）` },
        { label: "倍率", sub: `${MULTIPLE_LOW}〜${MULTIPLE_HIGH}倍` },
        { label: "事業の値段", sub: manRange(EV_LOW, EV_HIGH) },
      ],
      ops: ["×", "＝"],
      caption: `倍率は、似た上場会社の値段から出す。ここでは${MULTIPLE_LOW}〜${MULTIPLE_HIGH}倍とした（物語の仮の数字）`,
    },
    {
      type: "callout",
      tone: "point",
      title: "倍率は、どこから来る？",
      text: `上場している会社は、株の値段が毎日ついているので、「会社全体の値段が、EBITDAの何倍か」を計算できます。似た仕事をする上場会社の倍率を借りてきて、かわせみ精工の直したEBITDAに掛けるのです。${MULTIPLE_LOW}倍なら、「事業の値段を、EBITDAの${MULTIPLE_LOW}年分で取り戻せる」という見方になります。ただ、中小企業は上場会社と比べて株を売り買いしにくいので、中小M&Aガイドラインの参考資料は、**30%程度割り引くケースもある**としています。似た上場会社を選び間違えないことも大事です。ここでの**${MULTIPLE_LOW}〜${MULTIPLE_HIGH}倍は、割り引いたあとの倍率として置いた、物語のための仮の数字**で、相場ではありません。`,
    },
    {
      type: "p",
      text: "こうして出したのは、借金を引く前の**事業の値段**です。でも、株式譲渡で社長が受け取るのは**株の値段**。その間をつなぐのが、借金と、会社にあるお金です。ガイドラインの参考資料の式は「EBITDA × 倍率 − 正味の借金（借入 − 現金）」。かわせみ精工では同じ考え方で、お金に近い保険の解約返戻金を足し、借金と同じくいずれ払う退職金の約束も引きます。",
    },
    {
      type: "bridge",
      title: `事業の値段から、株の値段へ（${MULTIPLE_LOW}倍のとき）`,
      unit: "万円",
      start: MULTIPLE_BRIDGE.start,
      steps: MULTIPLE_BRIDGE.steps,
      end: MULTIPLE_BRIDGE.end,
      caption: "札は、足し引きの理由（借金・お金・お金に近い・載っていない）",
    },
    {
      type: "drill",
      question: `倍率が**${MULTIPLE_HIGH}倍**のとき、**株の値段**はいくらでしょう。`,
      given: [
        { label: "直したEBITDA", value: `${fmt(EBITDA_NORMAL_47)}万円` },
        { label: "倍率", value: `${MULTIPLE_HIGH}倍` },
        { label: "銀行からの借入", value: `${fmt(DEBT_47)}万円` },
        { label: "会社にある現金", value: `${fmt(CASH_47)}万円` },
        { label: "保険の解約返戻金", value: `${fmt(MARKET_VALUE_47.insuranceSurrender)}万円` },
        { label: "退職金の約束", value: `${fmt(RETIREMENT_OBLIGATION_47)}万円` },
      ],
      answer: MULTIPLE_PRICE_HIGH,
      unit: "万円",
      hint: `${fmt(EBITDA_NORMAL_47)} × ${MULTIPLE_HIGH} で事業の値段を出してから、借入と退職金の約束を引き、現金と保険を足します。`,
      explanation: `${fmt(EBITDA_NORMAL_47)} × ${MULTIPLE_HIGH} ＝ ${fmt(EV_HIGH)}。${fmt(EV_HIGH)} − ${fmt(DEBT_47)} ＋ ${fmt(CASH_47)} ＋ ${fmt(MARKET_VALUE_47.insuranceSurrender)} − ${fmt(RETIREMENT_OBLIGATION_47)} ＝ **${fmt(MULTIPLE_PRICE_HIGH)}万円**。${MULTIPLE_LOW}倍なら${fmt(MULTIPLE_PRICE_LOW)}万円なので、倍率法の幅は${manRange(MULTIPLE_PRICE_LOW, MULTIPLE_PRICE_HIGH)}です。`,
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、借金を引くのか",
      text: `第2章で社長は「借金${formatManYen(DEBT_47)}もある会社が、売れるのか」と心配していました。答えは「売れる。ただし、借金の分は値段から引かれる」です。株式譲渡では、買い手は借金ごと会社を引き継ぎます。事業がいくら稼いでも、そこから借金を返すのは買い手です。だから、**事業の値段から正味の借金を引いたものが、株の値段**になります。年買法でも、時価純資産の段で、すでに借金を引いていました。`,
    },
    {
      type: "callout",
      tone: "warn",
      title: "倍率は、直した数字に掛ける",
      text: `決算書のままのEBITDA（${fmt(EBITDA_BOOK_47)}万円）に${MULTIPLE_LOW}倍を掛けると、事業の値段は${formatManYen(EBITDA_BOOK_47 * MULTIPLE_LOW)}。直したEBITDAで出すより${fmt(EV_LOW - EBITDA_BOOK_47 * MULTIPLE_LOW)}万円も小さくなります。倍率は、利益の小さなずれを何倍にも大きくします。**掛ける前に直す**。第5章の仕事が、ここで効いてきます。`,
    },
  ],
};

/** 核心⑤ DCF法：将来のお金を、今の値段に */
export const explainDcf: ExplainScene = {
  kind: "explain",
  id: "s6-dcf",
  eyebrow: "核心⑤ ／ DCF法",
  title: "将来のお金を、今の値段に直す",
  blocks: [
    {
      type: "p",
      text: "三つ目の見方は、**将来のお金**です。会社を買うのは、これから生まれるお金を手に入れるため。それなら、これから生まれるお金を足し合わせれば、値段になりそうです。ただ、一つ気をつけることがあります。",
    },
    {
      type: "compare",
      left: {
        label: "今の1,000万円",
        emoji: "💴",
        items: ["すぐに、機械や新しい仕事に使える", "確かに、手元にある"],
      },
      right: {
        label: "1年後の1,000万円",
        emoji: "⏳",
        items: ["1年待たないと、使えない", "本当に入るかは、分からない"],
      },
      caption: "同じ1,000万円でも、今のほうが値打ちがある",
    },
    {
      type: "formula",
      parts: [
        { label: "1年後のお金" },
        { label: "1 ＋ 割引率" },
        { label: "今の値段" },
      ],
      ops: ["÷", "＝"],
      caption: "割引率は、待つことと、入らないかもしれないことへの「ごほうび」の大きさ",
    },
    {
      type: "drill",
      question: `割引率を年${pct0(DCF_EX.rate)}とします。1年後に入る**${fmt(DCF_EX.future)}万円**は、今の値段でいくらでしょう。`,
      given: [
        { label: "1年後に入るお金", value: `${fmt(DCF_EX.future)}万円` },
        { label: "割引率", value: `年${pct0(DCF_EX.rate)}` },
      ],
      answer: DCF_EX_NOW,
      unit: "万円",
      hint: `${fmt(DCF_EX.future)} ÷（1 ＋ ${DCF_EX.rate}）です。`,
      explanation: `${fmt(DCF_EX.future)} ÷ ${1 + DCF_EX.rate} ＝ **${fmt(DCF_EX_NOW)}万円**。今の${fmt(DCF_EX_NOW)}万円が、年${pct0(DCF_EX.rate)}で育つと1年後に${fmt(DCF_EX.future)}万円になる、の逆です。2年後のお金なら${1 + DCF_EX.rate}で2回、3年後なら3回割ります。遠い将来のお金ほど、今の値段は小さくなります。`,
    },
    {
      type: "callout",
      tone: "point",
      title: "DCF法",
      text: "会社がこれから毎年生むお金を、事業の計画から見積もり、一年ずつ今の値段に直して足し合わせるのが**DCF法**です。理屈がいちばん通っていて、会社の将来の姿を、そのまま値段に映せます。",
    },
    {
      type: "cards",
      title: "ただし、前提しだいで大きく動く",
      items: [
        { emoji: "📝", title: "事業の計画", text: "これから何年か、売上や利益がどう動くか。計画が甘ければ、値段も甘くなる。", tone: "sea" },
        { emoji: "🎯", title: "割引率", text: "何%で割り引くか。入らないかもしれない分を大きく見るほど、値段は小さくなる。", tone: "lantern" },
        { emoji: "♾️", title: "計画の先", text: "計画の先も、会社は続く。その分をどう数えるかで、値段の多くが決まることもある。", tone: "coral" },
      ],
    },
    {
      type: "callout",
      tone: "example",
      title: "かわせみ精工では",
      text: "社長に聞くと、決まった取引先から注文を受けて、毎年きちんと納めてきたけれど、何年か先までの売上や利益の**計画を作ったことはない**そうです。計画がないまま割引率だけ決めても、根拠のない数字になります。この章では、DCF法で値段は出さず、計画を作ったら、ほかの見方を確かめるのに使います。",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、DCFの考え方を知っておくのか",
      text: "年買法の年数も、倍率法の倍率も、長く稼ぎ続けそうな会社ほど大きくなります。どちらも「この会社は、これから先、どれだけお金を生み続けるか」という見立てを、一つの数に縮めたものと言えます。会社の値段の根っこは、**これから生まれるお金の値打ち**。この考え方を知っておくと、年数や倍率の大きさを、自分の言葉で説明できます。",
    },
  ],
};

/** 核心⑥ いちばん大事な「なぜ」：値段を幅で出す */
export const explainRange: ExplainScene = {
  kind: "explain",
  id: "s6-range",
  eyebrow: "核心⑥ ／ いちばん大事な「なぜ」",
  title: "値段は、一つの数字ではなく幅で出す",
  blocks: [
    {
      type: "p",
      text: "3つの見方で出した数字を、同じ物差しに並べてみましょう。",
    },
    {
      type: "range",
      title: "かわせみ精工の、値段の目安",
      unit: "万円",
      rows: RANGE_ROWS,
      markers: [{ label: "社長が聞いてきた数字", value: OWNER_RULE_PRICE }],
      band: { label: "社長に伝える幅", low: PROPOSED_LOW, high: PROPOSED_HIGH },
      caption: "DCF法は、事業の計画を作ってから重ねる",
    },
    {
      type: "p",
      text: `見方によって、数字は違います。時価純資産は**持っているもの**だけ、年買法はそこに**稼ぐ力**を足したもの、倍率法は**相場**から借金などを引いたもの。見ているものが違うので、違う数字が出るのは自然なことです。重ねると、かわせみ精工の値段の目安は、**おおよそ${manRange(PROPOSED_LOW, PROPOSED_HIGH)}**。社長が聞いてきた${formatManYen(OWNER_RULE_PRICE)}には、どの見方でも届きません。`,
    },
    {
      type: "chain",
      title: "一つの数字で伝えると",
      nodes: [
        { emoji: "🗣️", label: `「${formatManYen(OWNER_RULE_PRICE)}で売れます」と、一つの数字で伝える` },
        { emoji: "💭", label: `社長も家族も、${formatManYen(OWNER_RULE_PRICE)}を前提に、売ったあとの暮らしを考え始める` },
        {
          emoji: "📉",
          label: `買い手の意向表明は${formatManYen(LOI_PRICE)}。社長には「${formatManYen(OWNER_RULE_PRICE - LOI_PRICE)}も値切られた」と映る`,
          linkLabel: "でも",
        },
        { emoji: "💔", label: "話がこじれて、いい買い手を逃す。アドバイザーへの信頼も失う", tone: "bad" },
      ],
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、幅で出すのか",
      text: "値段は、売り手と買い手が話し合い、最後に合意した金額で決まります。計算した数字は、合意に向かうための**根拠**です。根拠のある幅を先に社長と合わせておけば、買い手の申し出を落ち着いて受け止められ、「ここより下なら売らない」という線も、前もって決められます。**値段を幅で出すことは、社長の期待を根拠で支え、交渉の中で社長を守ること**です。",
    },
    {
      type: "callout",
      tone: "point",
      title: "幅の中の、どこに落ちるか",
      text: "幅の上のほうで決まるか、下のほうで決まるかは、交渉しだいです。たとえば、**買い手の候補が多いほど、値段は上がりやすい**（核心③の研究でも、買い手の候補が多い取引ほど、年数が長くなっていました）。買い手にとってのうれしさ（あおさぎ機工なら、腕のいい職人と工場が一度に手に入る）も、値段を上に押します。そして値段だけでなく、社員の雇用、保証を外すこと（第5章）、社長の引き継ぎの期間など、**条件全体**で考えます。",
    },
    {
      type: "mentor",
      mood: "proud",
      text: `${formatManYen(OWNER_RULE_PRICE)}を頭から否定するんじゃない。根拠のある${manRange(PROPOSED_LOW, PROPOSED_HIGH)}を、社長と一緒に握る。それが、売り手のアドバイザーの値付けだよ。`,
    },
  ],
};
