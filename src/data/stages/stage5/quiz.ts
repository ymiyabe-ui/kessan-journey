import type { QuizScene } from "@/data/types";
import { QUIZ_N, QUIZ_N_ANSWER } from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const q = QUIZ_N;

/** 確認クイズ：3問（1問目の数字は figures.ts の QUIZ_N と同じ。tests で確かめる） */
export const quizScene: QuizScene = {
  kind: "quiz",
  id: "s5-quiz",
  title: "確認クイズ",
  intro: "買い手の目を確かめよう。まちがえても大丈夫。解説で、直し方と理由をもう一度つかもう。",
  questions: [
    {
      id: "q1",
      scenario: `ある町工場の直前期。営業利益 ${fmt(q.operating)}万円。社長の報酬は ${fmt(q.ownerPay)}万円で、引退後に会社を任せる人の報酬は ${fmt(q.successorPay)}万円の見込み。会社で払っている社長の車の費用が ${fmt(q.ownerCar)}万円（買い手のもとでは要らない）。`,
      question: "この会社の正常収益力（営業利益の段）は、いくらでしょう？",
      options: [
        {
          text: `${fmt(q.operating + q.ownerPay + q.ownerCar)}万円`,
          feedback: `社長の報酬を全部足し戻しているね。社長が引退しても、会社を任せる人の報酬${fmt(q.successorPay)}万円は要るよ。`,
        },
        {
          text: `${fmt(QUIZ_N_ANSWER)}万円`,
          feedback: `正解！ ${fmt(q.operating)} ＋（${fmt(q.ownerPay)} − ${fmt(q.successorPay)}）＋ ${fmt(q.ownerCar)} ＝ ${fmt(QUIZ_N_ANSWER)}万円。社長の報酬は、後任との差だけを直すよ。`,
        },
        {
          text: `${fmt(q.operating)}万円`,
          feedback: `決算書のままだね。社長の報酬が後任より${fmt(q.ownerPay - q.successorPay)}万円多いぶん、実力より小さく見えているよ。`,
        },
        {
          text: `${fmt(q.operating + q.ownerPay - q.successorPay)}万円`,
          feedback: `報酬の差は直せているね。でも、買い手のもとでは要らない車の費用${fmt(q.ownerCar)}万円も足し戻すよ。`,
        },
      ],
      answer: 1,
      explanation: `[[seijo-shueki-ryoku]] ＝ 決算書の営業利益 ＋ 社長の報酬と後任の報酬の差 ＋ 要らなくなる経費 − 載っていない費用。${fmt(q.operating)} ＋ ${fmt(q.ownerPay - q.successorPay)} ＋ ${fmt(q.ownerCar)} ＝ **${fmt(QUIZ_N_ANSWER)}万円**。社長の報酬は、**全部ではなく、差だけ**を直します。`,
    },
    {
      id: "q2",
      scenario: "株式譲渡で会社を買う前に、買い手が会社の中身を調べている（DD）。",
      question: "「決算書に載っていない義務（簿外債務）」として、とくに確かめるべきものはどれでしょう？",
      options: [
        {
          text: "銀行からの長期借入金",
          feedback: "借入金は、B/Sの負債にきちんと載っているよ。載っていないものを探そう。",
        },
        {
          text: "仕入れ先への買掛金",
          feedback: "買掛金も、B/Sの流動負債に載っているよ。",
        },
        {
          text: "退職金の規程があるのに、積み立て（引当金）が決算書に載っていない、社員への退職金の約束",
          feedback: "正解！ 規程で約束しているのに、払うまで決算書に出てこない。中小企業でよく見つかる簿外債務だよ。",
        },
        {
          text: "毎年の減価償却費",
          feedback: "減価償却費は、P/Lに載っている費用で、支払いの義務ではないよ。",
        },
      ],
      answer: 2,
      explanation:
        "[[bogai-saimu]]は、支払う義務があるのに、B/Sに載っていないもの。退職金の約束のほか、未払いの残業代や、ほかの会社の借金の保証なども探します。株式譲渡では、載っていない義務もまるごと買い手が引き継ぐので、**売り手の側から先に探して、金額まで出しておく**のが大事です。",
    },
    {
      id: "q3",
      scenario: "社長が会社の借入に個人保証をつけたまま、株式譲渡で会社を売ることになった。",
      question: "社長の個人保証について、正しいのはどれでしょう？",
      options: [
        {
          text: "自動では外れない。株を渡すのと同時に外せるよう早めに銀行に相談し、外れなかったときの取り決めも最終契約に書いておく",
          feedback: "正解！ 外すかどうかを最後に決めるのは銀行。だから早めに相談し、株を渡すのと同時に外すのを目指すの。",
        },
        {
          text: "株を買い手に渡せば、保証は自動で外れる",
          feedback: "外れないの。保証は社長と銀行の約束で、株の持ち主が替わっても、その約束は残るよ。",
        },
        {
          text: "借入は会社ごと買い手に移るので、保証のことは気にしなくてよい",
          feedback: "借入は会社に残るけれど、保証は社長個人の約束。外さないと、売ったあとも社長が背負い続けるよ。",
        },
        {
          text: "売った代金で、借入を全部返さなければならない",
          feedback: "必ずしもそうではないよ。買い手が借り換えたり、保証を引き受けたりする方法もある。大事なのは、外す段取りを決めておくこと。",
        },
      ],
      answer: 0,
      explanation:
        "[[kojin-hosho]]は、社長と銀行の約束です。株式譲渡で会社の持ち主が替わっても、**自動では外れません**。外すかどうかを最後に決めるのは銀行なので、早めに相談し、**株を渡すのと同時に外す**のを目指します（買い手のお金で借り換えるのも有効な手です）。同時に外せないときは、外れなかったときの取り決めを最終契約に書いておきます。",
    },
  ],
};
