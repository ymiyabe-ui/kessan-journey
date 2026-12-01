import type { QuizScene } from "@/data/types";
import { BIG_ORDER, LAND_SALE } from "../../company";
import { formatManYen } from "../../../lib/pl";
import {
  ALL_ADDBACK_47,
  BIG_ORDER_MONTHLY,
  BIG_ORDER_RECEIVABLES_UP,
  BIG_ORDER_SALES_UP,
  DEBT_47,
  MARKET_NET_ASSETS,
  NET_47,
  NET_WITHOUT_LAND,
  NORMAL_47,
  OPERATING,
  ORDINARY_47,
  OWNER_PAY_DIFF,
  PROPOSED_HIGH,
  PROPOSED_LOW,
  SALES,
} from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");

/** 最終クイズ：6問（章ごとに1問。数字は figures.ts から読み、tests で確かめる） */
export const quizScene: QuizScene = {
  kind: "quiz",
  id: "f-quiz",
  title: "最終クイズ ── 6つの目",
  intro: "役員会のあとの、ふりかえりです。6つの章の目を、かわせみ精工の決算書で確かめよう。",
  questions: [
    {
      id: "q1",
      scenario: `役員「来期の純利益も、第47期と同じ${fmt(NET_47)}万円くらいと見ていいですか？」。第47期の経常利益は${fmt(ORDINARY_47)}万円、土地の売却益は${fmt(LAND_SALE.gain)}万円。税金は、税引前の利益の3割とする。`,
      question: "土地を売っていなかったら、第47期の純利益はいくらだったでしょう？",
      options: [
        { text: `${fmt(NET_47)}万円`, feedback: "それは決算書のままの純利益。一度きりの土地の売却益が入っているよ。" },
        {
          text: `${fmt(NET_WITHOUT_LAND)}万円`,
          feedback: `正解！ 経常利益${fmt(ORDINARY_47)}万円から税金3割を引いて${fmt(NET_WITHOUT_LAND)}万円。来期の目安は、こちらに近いね。`,
        },
        { text: `${fmt(ORDINARY_47)}万円`, feedback: "それは経常利益。純利益にするには、税金を引くよ。" },
        {
          text: `${fmt(NET_47 - LAND_SALE.gain)}万円`,
          feedback: `売却益${fmt(LAND_SALE.gain)}万円をそのまま引いたね。でも、売却益にも税金がかかっていたので、引きすぎだよ。`,
        },
      ],
      answer: 1,
      explanation: `一度きりの利益を除くと、税引前は経常利益の${fmt(ORDINARY_47)}万円。税金3割を引いて **${fmt(NET_WITHOUT_LAND)}万円** です（第1章）。純利益${fmt(NET_47)}万円をそのまま来期の目安にすると、ほぼ倍に見積もってしまいます。だから、続くもうけの営業利益（${OPERATING.map(fmt).join(" → ")}万円）を見るのです。`,
    },
    {
      id: "q2",
      scenario: `役員「株を買ったら、かわせみ精工の借入${fmt(DEBT_47)}万円はどうなるんですか？」（株式譲渡で、会社ごと引き継ぐ）`,
      question: "いちばん正しい答えはどれでしょう？",
      options: [
        {
          text: "借金は会社に残ったまま。買い手は株と一緒に、借金ごと会社を引き継ぐ。だから値段の土台は、借金を引いたあとの純資産",
          feedback: "正解！ 株式譲渡では、会社の持ち主が変わるだけ。借金も会社と一緒に引き継がれるよ。",
        },
        { text: "社長が個人で返すので、買い手には関係ない", feedback: "借金は会社のもの。社長の保証は付いているけれど、返すのは会社だよ。" },
        { text: "株を売ると同時に、借金はなくなる", feedback: "株の持ち主が変わっても、会社の借金は消えないよ。" },
        {
          text: "買い手は株の代金とは別に、すぐに全額を返さなければならない",
          feedback: "すぐに返す決まりはないよ。会社の借金として残り、会社が返していく（借り換えることはある）。",
        },
      ],
      answer: 0,
      explanation: `株式譲渡は、会社の持ち主が変わるだけで、借金は会社に残ったまま、買い手が会社ごと引き継ぎます（第2章）。だから、値段の土台は借金を引いたあとの純資産で、倍率法でも事業の値段から借金を引きました（第6章）。なお、借入${fmt(DEBT_47)}万円に付いた社長の個人保証は、自動では外れません（第5章）。`,
    },
    {
      id: "q3",
      scenario: `大口の注文で、売上が${BIG_ORDER.salesIncreaseRate * 10}割（第47期の売上${formatManYen(SALES[2])}なら、年${fmt(BIG_ORDER_SALES_UP)}万円）増える。材料は先に買い、入金は${BIG_ORDER.collectionMonths}か月先。`,
      question: "増えた売上の分だけで、売掛金はおよそいくらふくらむでしょう？",
      options: [
        { text: `${fmt(BIG_ORDER_MONTHLY)}万円`, feedback: "それは、ひと月分の売上の増え分。入金までは2か月あるよ。" },
        { text: `${fmt(BIG_ORDER_SALES_UP)}万円`, feedback: "それは1年分の売上の増え分。いつも残っているのは、入金を待っている2か月分だよ。" },
        {
          text: `${fmt(BIG_ORDER_RECEIVABLES_UP)}万円`,
          feedback: `正解！ ひと月${fmt(BIG_ORDER_MONTHLY)}万円 × ${BIG_ORDER.collectionMonths}か月 ＝ ${fmt(BIG_ORDER_RECEIVABLES_UP)}万円。その分、お金が先に出ていくね。`,
        },
        { text: `${fmt(BIG_ORDER_SALES_UP / 2)}万円`, feedback: "半年分で数えたね。入金までは2か月だよ。" },
      ],
      answer: 2,
      explanation: `年${fmt(BIG_ORDER_SALES_UP)}万円なら、ひと月${fmt(BIG_ORDER_MONTHLY)}万円。入金が${BIG_ORDER.collectionMonths}か月先なので、いつも${BIG_ORDER.collectionMonths}か月分の **${fmt(BIG_ORDER_RECEIVABLES_UP)}万円** が、まだ入っていない売上として残ります（第2章の売掛金、第3章の黒字倒産）。利益は増えても、その分のお金は先に出ていくので、受ける前に手当てが要ります。`,
    },
    {
      id: "q4",
      scenario: "役員「粗利率が27%から25%に下がっているのは、なぜですか？」",
      question: "いちばんよい答えはどれでしょう？",
      options: [
        { text: "「業界全体が厳しいので、仕方がありません」", feedback: "かわせみ精工の理由になっていないし、手当てもないね。" },
        { text: "「売上は伸びているので、心配はいりません」", feedback: "売上の伸びは、粗利率の下がった理由に答えていないよ。" },
        { text: "「決算書の作り方の違いによるものです」", feedback: "作り方は変わっていないよ。理由は、材料の値上がりだったね。" },
        {
          text: "「鋼材の値上がりを売値に乗せきれていないためです。大口の注文の条件と合わせて、取引先と値上げを交渉しています」",
          feedback: "正解！ 理由と手当てをセットで答えたね。",
        },
      ],
      answer: 3,
      explanation:
        "弱いところは、**理由と手当てとセットで**答えます（第4章）。理由だけだと不安の材料に、手当てだけだと話をそらしたように聞こえます。数字が動いた理由を確かめておくことが、答えの準備です。",
    },
    {
      id: "q5",
      scenario: `役員「社長の報酬がなくなるなら、利益はもっと増えるのでは？ ${fmt(ALL_ADDBACK_47)}万円稼げると見ていいですか？」`,
      question: "どう答えるのがよいでしょう？",
      options: [
        {
          text: `「はい。社長の報酬と社長のための経費を全部足し戻すと、${fmt(ALL_ADDBACK_47)}万円です」`,
          feedback: "社長の報酬を全部足し戻すと、後任の社長の報酬が入っていないよ。",
        },
        {
          text: `「いいえ。後任の方にも報酬が要るので、差の${fmt(OWNER_PAY_DIFF)}万円だけを足します。社長のための経費を外し、退職金の約束の増え分を費用に入れて、ふだん稼ぐ力は${fmt(NORMAL_47)}万円です」`,
          feedback: "正解！ 社長が抜けたあとの姿に、上にも下にも直したね。",
        },
        {
          text: `「いいえ。決算書の営業利益${fmt(OPERATING[2])}万円が、ふだん稼ぐ力です」`,
          feedback: "決算書のままだと、社長の報酬や社長のための経費が、買い手のもとでの姿になっていないよ。",
        },
        { text: "「EBITDAの3,000万円が、ふだん稼ぐ力です」", feedback: "EBITDAは減価償却費を足し戻した数字。機械の買い替えのお金は、いずれ要るよ。" },
      ],
      answer: 1,
      explanation: `[[seijo-shueki-ryoku]]は、社長がいなくなったあと、買い手のもとで続けたときの姿に直した利益です（第5章）。報酬は全部ではなく、後任との差だけを直します。${fmt(ALL_ADDBACK_47)}万円と答えると、DDで崩れて、説明する人の信用まで失います。`,
    },
    {
      id: "q6",
      scenario: "役員会のあと、役員の一人が近づいてきて言った。「1億円なら、今日この場で決めますよ」",
      question: "売り手のアドバイザーとして、どうするのがよいでしょう？",
      options: [
        {
          text: "社長と握った幅の中なので、その場で「お受けします」と答える",
          feedback: "どこまでなら売るかを決めるのは社長。アドバイザーがその場で受けてはいけないよ。",
        },
        { text: "「1億円は安すぎます。本来は2億円の会社です」と返す", feedback: "2億円には根拠がなかったね。根拠のない数字は、信用を落とすよ。" },
        {
          text: `その場では答えず、持っているものだけで時価純資産${formatManYen(MARKET_NET_ASSETS)}あることを伝えて、社長に持ち帰る`,
          feedback: "正解！ 根拠を示しつつ、決めるのは社長。手の内も守れたね。",
        },
        {
          text: `「${formatManYen(PROPOSED_HIGH)}までなら」と、幅の上の端を伝える`,
          feedback: "上の端でも、幅を見せれば手の内を明かすことになるよ。",
        },
      ],
      answer: 2,
      explanation: `${formatManYen(PROPOSED_LOW)}は、社長と握った幅の下の端にあたりますが、持っているもの（時価純資産${formatManYen(MARKET_NET_ASSETS)}）より安い値段でもあります。その根拠は示してよい。けれど、**どこまでなら売るかを決めるのは社長**です。社長と握った幅は手の内なので、その場で受けも、見せもせず、持ち帰ります。`,
    },
  ],
};
