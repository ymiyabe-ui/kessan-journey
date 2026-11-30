import type { ExplainScene } from "@/data/types";
import { DEPRECIATION_47, KAWASEMI_CF_47 } from "../../company";
import {
  CASH_BRIDGE,
  CASH_CHANGE,
  FINANCING_CF,
  INVESTING_CF,
  NET_INCOME_47,
  OPERATING_BRIDGE,
  OPERATING_CF,
} from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const signed = (n: number) => (n >= 0 ? `＋${fmt(n)}` : `−${fmt(-n)}`);

/** 核心④ かわせみ精工の営業CFを、利益から組み立てる */
export const explainOperating: ExplainScene = {
  kind: "explain",
  id: "s3-operating",
  eyebrow: "核心④ ／ 本業が生んだお金",
  title: "利益から、本業のお金を組み立てる",
  blocks: [
    {
      type: "p",
      text: "まずは「営業」の箱から。P/Lの税引前当期純利益から出発して、利益とお金がずれる分を一つずつ直していくと、本業が1年で生んだお金（営業キャッシュフロー）が出てきます。数字は、P/Lと2期分のB/Sから拾います。",
    },
    {
      type: "bridge",
      title: "かわせみ精工 第47期の営業キャッシュフロー",
      unit: "万円",
      start: OPERATING_BRIDGE.start,
      steps: OPERATING_BRIDGE.steps,
      end: OPERATING_BRIDGE.end,
    },
    {
      type: "callout",
      tone: "point",
      title: "いちばん大きいのは、減価償却費",
      text: `減価償却費${fmt(DEPRECIATION_47)}万円は、P/Lでは費用として引かれていますが、第47期にお金は出ていっていません（機械を買ったときに、もう払っています）。だから足し戻します。製造業は機械が多いので、この金額が大きくなります。`,
    },
    {
      type: "callout",
      tone: "example",
      title: "土地の売却益を引くのは、なぜ？",
      text: `第1章で見た特別利益${fmt(-KAWASEMI_CF_47.operating.gainOnLandSale)}万円は、本業のもうけではありません。土地を売って入ったお金は、次の「投資」の箱で、売ったお金の全額として数えます。ここで引いておかないと、二重に数えてしまうのです。`,
    },
    {
      type: "callout",
      tone: "why",
      title: "利益より、本業のお金のほうが多い",
      text: `第47期の営業キャッシュフローは${fmt(OPERATING_CF)}万円。当期純利益${fmt(NET_INCOME_47)}万円より多くなりました。本業は、きちんとお金を生んでいます。社長の「お金が消えた」の原因は、本業ではなく、**ほかの2つの箱**にありそうです。`,
    },
  ],
};

/** 核心⑤ 210万円の謎を、3区分で解く */
export const explainCashBridge: ExplainScene = {
  kind: "explain",
  id: "s3-cash",
  eyebrow: "核心⑤ ／ 通帳の謎を解く",
  title: "お金は、消えずに形を変えていた",
  blocks: [
    {
      type: "p",
      text: "いよいよ、社長の通帳の謎です。第46期末の現金預金から出発して、営業・投資・財務の3つの箱の出入りを順に足し引きしてみましょう。",
    },
    {
      type: "bridge",
      title: "かわせみ精工 第47期の現金の動き",
      unit: "万円",
      start: CASH_BRIDGE.start,
      steps: CASH_BRIDGE.steps,
      end: CASH_BRIDGE.end,
    },
    {
      type: "drill",
      question: "3つの箱の合計（営業CF ＋ 投資CF ＋ 財務CF）を計算してください。これが、1年で増えた現金です。",
      given: [
        { label: "営業キャッシュフロー", value: `${signed(OPERATING_CF)}万円` },
        { label: "投資キャッシュフロー", value: `${signed(INVESTING_CF)}万円` },
        { label: "財務キャッシュフロー", value: `${signed(FINANCING_CF)}万円` },
      ],
      answer: CASH_CHANGE,
      unit: "万円",
      hint: "プラスは足し、マイナスは引きます。",
      explanation: `${fmt(OPERATING_CF)} − ${fmt(-INVESTING_CF)} − ${fmt(-FINANCING_CF)} ＝ **${fmt(CASH_CHANGE)}万円**。通帳の増え方と、ぴったり一致します。`,
    },
    {
      type: "callout",
      tone: "point",
      title: "社長への答え",
      text: `お金は消えていません。本業で${fmt(OPERATING_CF)}万円を生み、そこから**新しい機械に${fmt(-KAWASEMI_CF_47.investing.capex)}万円**、**借入の返済に${fmt(-KAWASEMI_CF_47.financing.debtRepayment)}万円**を使いました。土地を売った${fmt(KAWASEMI_CF_47.investing.landSale)}万円が入ったので、差し引きで${fmt(CASH_CHANGE)}万円が残った、というわけです。`,
    },
    {
      type: "callout",
      tone: "why",
      title: "この会社のお金の形は、健康か",
      text: "営業がプラスで、そのお金で機械を買い、借入を返している。核心②で見た「健康な家計の形」と同じです。ただし今年は、土地の売却という**一度きりの入金**に助けられています。土地がなければ、現金は減っていました。来年以降も同じように機械を買うなら、本業のお金だけで足りるかを見ておく必要があります。",
    },
  ],
};

/** 核心⑥ 黒字倒産と、なぜM&AでC/Fを見るのか */
export const explainWhyCF: ExplainScene = {
  kind: "explain",
  id: "s3-why",
  eyebrow: "核心⑥ ／ いちばん大事な「なぜ」",
  title: "会社は、赤字ではなく、お金が尽きて倒れる",
  blocks: [
    {
      type: "p",
      text: "社長が迷っている大口の注文を、お金の流れで考えてみましょう。売上が2割増え、利益も増える。それなのに危ないことがあります。",
    },
    {
      type: "chain",
      title: "売上が急に伸びると、何が起きるか",
      nodes: [
        { emoji: "📈", label: "大口の注文で、毎月の売上が増える" },
        { emoji: "🧱", label: "材料を先に、多めに仕入れて払う（在庫が増える）" },
        { emoji: "👷", label: "残業代など、人件費も先に払う" },
        { emoji: "🧾", label: "納めても、入金は今と同じなら約2か月後（売掛金が増える）", linkLabel: "でも" },
        { emoji: "📉", label: "利益は増えているのに、手元の現金が先に減っていく" },
        { emoji: "⛔", label: "支払いの日にお金が足りず、会社が続けられなくなる（黒字倒産）", tone: "bad" },
      ],
    },
    {
      type: "callout",
      tone: "warn",
      title: "伸びているときほど、危ない",
      text: "売上が伸びるときは、材料や人件費の支払いが入金より先に来ます。売掛金と在庫がふくらむほど、お金は先に出ていく。**利益は「いつかは入るお金」、支払いは「今日出ていくお金」**です。大口の注文を受ける前に、入金までの間のお金が足りるかを確かめるのは、そのためです。",
    },
    {
      type: "callout",
      tone: "why",
      title: "なぜ、M&Aでお金の流れを見るのか",
      text: "会社を買う人が本当に手にしたいのは、帳簿の利益ではなく、**会社がこれから生み出すお金**です。利益は出ているのに、営業キャッシュフローが少ない年が何年も続くなら、売掛金が回収できていない、在庫が売れ残っている、などのサインかもしれません。買い手は、利益とお金のずれの理由を必ず確かめます。",
    },
    {
      type: "callout",
      tone: "point",
      title: "この先の章で",
      text: `本業のもうけ（営業利益）に減価償却費を足すと、「本業がお金を生む力」のおおよその目安になります。かわせみ精工なら、営業利益1,200万円 ＋ 減価償却費${fmt(DEPRECIATION_47)}万円。この目安は、第5章で「EBITDA」という名前で、値段の話に使います。`,
    },
    {
      type: "mentor",
      mood: "proud",
      text: "利益は会社の「成績」、お金は会社の「体温」。成績がよくても体温が下がりすぎたら、会社は動けなくなる。両方を見るのが、決算書を読む人の仕事だよ。",
    },
  ],
};
