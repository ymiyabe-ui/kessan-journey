import type { QuizScene } from "@/data/types";
import { formatManYen } from "../../../lib/pl";
import { QUIZ_E, QUIZ_E_ANSWER, QUIZ_M, QUIZ_M_ANSWER } from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const m = QUIZ_M;
const e = QUIZ_E;

/** 確認クイズ：3問（1・2問目の数字は figures.ts の QUIZ_M・QUIZ_E と同じ。tests で確かめる） */
export const quizScene: QuizScene = {
  kind: "quiz",
  id: "s6-quiz",
  title: "確認クイズ",
  intro: "値付けの目を確かめよう。まちがえても大丈夫。解説で、数え方と理由をもう一度つかもう。",
  questions: [
    {
      id: "q1",
      scenario: `ある町工場の直前期末。帳簿の純資産 ${fmt(m.bookNet)}万円。工場の土地は、帳簿で ${fmt(m.landBook)}万円、今の値段は ${fmt(m.landNow)}万円。B/Sに載っていない退職金の約束が ${fmt(m.retirement)}万円ある。`,
      question: "この会社の時価純資産は、いくらでしょう？",
      options: [
        {
          text: formatManYen(m.bookNet),
          feedback: "帳簿のままだね。土地は昔の値段のまま、退職金の約束も入っていないよ。",
        },
        {
          text: formatManYen(m.bookNet + m.landNow - m.landBook),
          feedback: `土地の含み益は足せているね。でも、載っていない退職金の約束${fmt(m.retirement)}万円も引くよ。`,
        },
        {
          text: formatManYen(QUIZ_M_ANSWER),
          feedback: `正解！ ${fmt(m.bookNet)} ＋（${fmt(m.landNow)} − ${fmt(m.landBook)}）− ${fmt(m.retirement)} ＝ ${fmt(QUIZ_M_ANSWER)}万円。上がる直しも、下がる直しも入れたね。`,
        },
        {
          text: formatManYen(m.bookNet - m.retirement),
          feedback: `退職金の約束は引けているね。でも、土地の含み益${fmt(m.landNow - m.landBook)}万円も足すよ。`,
        },
      ],
      answer: 2,
      explanation: `[[jika-junshisan]] ＝ 帳簿の純資産 ＋ 含み益 − 含み損 − 載っていない負債。${fmt(m.bookNet)} ＋ ${fmt(m.landNow - m.landBook)} − ${fmt(m.retirement)} ＝ **${fmt(QUIZ_M_ANSWER)}万円**。B/Sを、**上にも下にも**今の値段に直します。`,
    },
    {
      id: "q2",
      scenario: `ある会社の事業の値段（EBITDA × 倍率）が ${formatManYen(e.ev)}。銀行からの借入が ${fmt(e.debt)}万円、会社にある現金が ${fmt(e.cash)}万円。ほかに直すものはない。`,
      question: "株式譲渡で、この会社の株の値段の目安はいくらでしょう？",
      options: [
        {
          text: formatManYen(QUIZ_E_ANSWER),
          feedback: `正解！ ${fmt(e.ev)} − ${fmt(e.debt)} ＋ ${fmt(e.cash)} ＝ ${fmt(QUIZ_E_ANSWER)}万円。借金ごと引き継ぐので、正味の借金の分だけ小さくなるよ。`,
        },
        {
          text: formatManYen(e.ev),
          feedback: "それは、借金を引く前の事業の値段だね。株式譲渡では借金ごと引き継ぐので、株の値段は小さくなるよ。",
        },
        {
          text: formatManYen(e.ev - e.debt - e.cash),
          feedback: "借入は引けているね。でも、会社にある現金は、買い手のものになるので足すよ。",
        },
        {
          text: formatManYen(e.ev + e.debt - e.cash),
          feedback: "足し引きが逆だね。借入は引き、現金は足すよ。",
        },
      ],
      answer: 0,
      explanation: `[[ruiji-kaisha-hikaku]]で出したのは、借金を引く前の事業の値段です。株の値段 ＝ 事業の値段 − 借入 ＋ 現金。${fmt(e.ev)} − ${fmt(e.debt)} ＋ ${fmt(e.cash)} ＝ **${fmt(QUIZ_E_ANSWER)}万円**。正味の借金（${fmt(e.debt - e.cash)}万円）の分だけ、事業の値段より小さくなります。`,
    },
    {
      id: "q3",
      scenario: "売り手の社長に、会社の値段の目安を伝える。",
      question: "値段を一つの数字ではなく「幅」で伝える理由として、いちばん近いのはどれでしょう？",
      options: [
        {
          text: "幅で言っておけば、あとで外れても責任を問われないから",
          feedback: "責任逃れのための幅ではないよ。幅の一つひとつに、根拠をつけるの。",
        },
        {
          text: "見方ごとに見ているものが違い、値段は最後は売り手と買い手の合意で決まるから。根拠のある幅で、社長の期待を先に合わせておく",
          feedback: "正解！ 根拠のある幅を先に社長と合わせておけば、買い手の申し出を落ち着いて受け止められるね。",
        },
        {
          text: "計算が難しく、正確な一つの数字が出せないから",
          feedback: "計算はできるの。大事なのは、見方によって答えが違うことと、最後は交渉で決まることだよ。",
        },
        {
          text: "買い手に、高いほうの数字だけを見せて交渉するため",
          feedback: "幅は、まず社長と期待を合わせるためのもの。高いほうだけを見せても、買い手は自分の物差しで値段を出してくるよ。",
        },
      ],
      answer: 1,
      explanation:
        "時価純資産は持っているもの、[[eigyoken]]は稼ぐ力、類似会社比較法は相場、[[dcf]]は将来のお金。見ているものが違うので、出る数字も違います。そして値段は、最後は**売り手と買い手の合意**で決まります。根拠のある幅を先に社長と合わせておけば、買い手の申し出を落ち着いて受け止められ、交渉で守る線も決められます。",
    },
  ],
};
