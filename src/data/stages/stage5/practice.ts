import type { ChoiceScene, TermsScene } from "@/data/types";
import { NORMALIZATION_47, RETIREMENT_OBLIGATION_47, SGA_47 } from "../../company";
import { ALL_ADDBACK, ALL_ADDBACK_TIMES, NORMAL_OPERATING, OPERATING_47, PRETAX_47 } from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const N = NORMALIZATION_47;

/** 用語：直す・探す・外すに名前をつける */
export const termsScene: TermsScene = {
  kind: "terms",
  id: "s5-terms",
  title: "直す・探す・外すに、名前をつけよう",
  intro: [
    {
      who: "mentor",
      mood: "smile",
      text: "今日の3つの仕事に、名前をつけておこう。直すのが正常収益力とEBITDA、探すのが簿外債務、外すのが個人保証。",
    },
    {
      who: "mentor",
      text: "どれも、買い手との面談で必ず出てくる言葉だよ。式や数字と一緒に、「なぜ大事か」まで言えるようにしておこう。",
    },
    { who: "you", mood: "smile", text: "はい！" },
  ],
  terms: ["seijo-shueki-ryoku", "ebitda", "bogai-saimu", "kojin-hosho"],
};

/** 実践：あおさぎ機工に、直した利益をどう出すか（分岐あり） */
export const choiceScene: ChoiceScene = {
  kind: "choice",
  id: "s5-practice",
  title: "あおさぎ機工に、直した利益をどう出す？",
  intro:
    "あおさぎ機工の担当者に、販管費の中身を送る日。社長が言います。「高く売れるなら、それに越したことはない。退職金の話は、聞かれたら答えればいいだろう」。千秋さんが、あなたに言います。「{san}、送る資料の組み立てを考えてみて」",
  notes: [
    `第47期の営業利益は${fmt(OPERATING_47)}万円（税引前当期純利益は${fmt(PRETAX_47)}万円。うち土地の売却益800万円）。`,
    `社長の報酬は${fmt(SGA_47.officerPay)}万円。あおさぎ機工が送る後任の社長の報酬は、${fmt(N.successorPay)}万円の見込み。`,
    `会社の車${N.ownerCar}万円と、私的な付き合いの交際費${N.ownerEntertainment}万円は、買い手のもとでは要らない。`,
    `退職金の規程があり、約束の増え分は毎年${N.retirementAccrual}万円ほど。今全員が自分から辞めたら払う額は${fmt(RETIREMENT_OBLIGATION_47)}万円。どちらも決算書に載っていない。`,
  ],
  mentorIntro:
    "正解当てじゃないよ。**選んだ一手が、前の一手と「だから」でつながるか**を見てね。読みが筋でつながるほど、矢印が光るよ。",
  afterLabel: "その後の、話の行方",
  steps: [
    {
      id: "how",
      nodeLabel: "直し方",
      title: "ステップ1 ── 決算書の利益を、どう直す？",
      question: "資料の土台です。決算書の利益を、どう直して見せますか？",
      options: [
        {
          id: "diff",
          emoji: "🎯",
          label: "社長がいなくなったあとの姿に合わせて、後任の報酬との差だけを直す。下がる直しも入れる",
          short: "差だけを、上にも下にも",
          start: "good",
          reaction:
            "いい土台だね。社長の報酬はゼロにはならない。**後任との差**だけを直し、載っていない費用も入れる。買い手のもとの姿を、そのまま映せるよ。",
        },
        {
          id: "all",
          emoji: "🎈",
          label: "社長の報酬・会社の車・私的な付き合いなど、社長に関わる費用はすべて足し戻す",
          short: "社長の費用を全部足し戻す",
          start: "ok",
          reaction:
            "社長がいる前提を外す発想はいいね。でも、社長が抜けたら、会社は誰が回すのかな。…このまま進めて、結果を見てみよう。",
        },
        {
          id: "none",
          emoji: "📄",
          label: "決算書は税理士の先生と作った正式なものなので、直さずにそのまま使う",
          short: "直さずに使う",
          start: "weak",
          reaction:
            "決算書を大事にする姿勢はいい。でも、決算書は今の社長がいる前提の数字。買い手のもとの姿とは違うかもしれないよ。進めてみよう。",
        },
      ],
    },
    {
      id: "read",
      nodeLabel: "読み",
      title: "ステップ2 ── ふだん稼ぐ力を、どう読む？",
      question: "ステップ1の直し方と「だから」でつながる読みはどれでしょう？",
      options: [
        {
          id: "n-normal",
          emoji: "📏",
          label: `正常収益力は${fmt(NORMAL_OPERATING)}万円。決算書の営業利益より実力は大きい。ただし、退職金の約束${fmt(RETIREMENT_OBLIGATION_47)}万円が決算書に載っていない`,
          short: `${fmt(NORMAL_OPERATING)}万円と、載っていない約束`,
          requires: ["diff"],
          reaction:
            "つながった！ 差だけを、上にも下にも直したから、**実力は大きいけれど、載っていない約束もある**、という両面が見えたね。",
          mismatchReaction: `読みは正しいの。でも、ステップ1の直し方からは、この数字は出てこない。全部足し戻したり、直さなかったりしたのに、急に${fmt(NORMAL_OPERATING)}万円になると、筋がねじれてしまうよ。`,
        },
        {
          id: "n-all",
          emoji: "🚀",
          label: `正常収益力は${fmt(ALL_ADDBACK)}万円。かわせみ精工は、決算書の${ALL_ADDBACK_TIMES.toFixed(1)}倍稼げる会社だ`,
          short: `${fmt(ALL_ADDBACK)}万円の会社`,
          requires: ["all"],
          reaction: `全部足し戻したなら、計算は合っている。…でも、その${fmt(ALL_ADDBACK)}万円には、後任の社長の報酬が入っていない。誰も回していない会社の利益なの。`,
          mismatchReaction:
            "直し方とつながらない読みだね。それに、社長の報酬を全部足し戻した数字は、買い手のもとでは出せない利益だよ。",
        },
        {
          id: "n-book",
          emoji: "🧾",
          label: `営業利益${fmt(OPERATING_47)}万円が、かわせみ精工の実力`,
          short: `${fmt(OPERATING_47)}万円が実力`,
          requires: ["none"],
          reaction:
            "直さなかったなら、筋は通っている。でも、社長の報酬が多いぶん、実力より小さく見えているかもしれない。しかも、退職金の約束は見落としたまま。",
          mismatchReaction:
            "直し方とつながらない読みだね。それに、決算書のままでは、社長がいる前提の数字のままだよ。",
        },
      ],
    },
    {
      id: "tell",
      nodeLabel: "伝え方",
      title: "ステップ3 ── あおさぎ機工に、どう送る？",
      question: "最後は、送る資料の書き方です。ここまでの2つの選択と「だから」でつながる伝え方を選んでください。",
      options: [
        {
          id: "honest",
          emoji: "🤝",
          label: `調整を一行ずつ、根拠（報酬の決め方・車の使い道・退職金の規程）をつけて送り、退職金の約束${fmt(RETIREMENT_OBLIGATION_47)}万円も一緒に先に伝える`,
          short: "根拠つきで、約束も先に",
          requires: ["diff", "n-normal"],
          reaction:
            "来たね！ 直し方 → 読み → 伝え方が、全部「だから」でつながった。上がる直しも下がる直しも根拠つきで、**載っていない約束まで先に**出せたよ。",
          mismatchReaction: `伝え方は立派。でも、ここまでの直し方と読みが、この資料を支えていないの。根拠の数字がずれたままだと、「${fmt(NORMAL_OPERATING)}万円はどこから？」と聞かれたときに答えられないよ。`,
        },
        {
          id: "bold",
          emoji: "📣",
          label: `「ふだん稼ぐ力は${fmt(ALL_ADDBACK)}万円」を資料の見出しにして、強く打ち出す`,
          short: `${fmt(ALL_ADDBACK)}万円を打ち出す`,
          requires: ["all", "n-all"],
          reaction: `${fmt(ALL_ADDBACK)}万円と読んだなら、筋は通っている。…でも、買い手は必ず「後任の報酬は？」と聞く。崩れる数字を見出しにすると、ほかの数字まで疑われるよ。`,
          mismatchReaction:
            "前の読みとつながらない伝え方だね。それに、崩れる数字を見出しにすると、ほかの数字まで疑われるよ。",
        },
        {
          id: "plain",
          emoji: "📨",
          label: "決算書をそのまま送り、直すかどうかは、あおさぎ機工に任せる",
          short: "そのまま送って任せる",
          requires: ["none", "n-book"],
          reaction:
            "直さないと読んだなら、筋は通っている。でも、売り手が直さなければ、買い手は自分の物差しで直すかもしれない。それに、退職金の約束は、いずれDDで見つかるよ。",
          mismatchReaction:
            "前の読みとつながらない伝え方だね。それに、直すのを買い手任せにすると、売り手の言い分を伝える機会をなくすよ。",
        },
      ],
    },
  ],
  endings: [
    {
      id: "great",
      emoji: "🌟",
      title: "直した利益を、根拠と一緒に渡せた",
      quality: 1,
      when: { firstPick: ["diff"], matches: [2] },
      narration: `数日後、あおさぎ機工の担当者から電話がありました。「下がる直しや、載っていない退職金の約束まで、根拠と一緒に先に出していただけるとは。この${fmt(NORMAL_OPERATING)}万円は、そのまま使わせてもらいます」。そして、こう続けました。「それから、社長の個人保証です。株をお引き受けする日に外れるよう、当社で借り換えることも含めて考えます。銀行へのご相談に要る当社の資料も、すぐにお出しします」`,
      mentor: `完璧。差だけを上にも下にも直し、載っていない約束まで先に出せたね。買い手のほうから保証の話をしてくれたのは、こちらを信頼してくれた証拠。次は、この${fmt(NORMAL_OPERATING)}万円と、退職金の約束を引いた純資産で、**かわせみ精工の値段を幅で出す**。第6章の仕事だよ。`,
    },
    {
      id: "linked-off",
      emoji: "🧩",
      title: "筋は通った。でも、直し方がずれていた",
      quality: 0.66,
      when: { matches: [2] },
      narration:
        "資料には筋が通っていて、担当者も「なるほど」と受け取ってくれました。けれど、あとで会社の中身を調べたとき、担当者は直し方の食い違いや、載っていない退職金の約束に気づき、数字を一から自分たちで直し始めました。",
      mentor:
        "矢印はつながっているの。でも、**全部足し戻しても、まったく直さなくても、社長がいなくなったあとの会社の姿は映らない**。後任との差だけを、上にも下にも直そう。",
    },
    {
      id: "half",
      emoji: "🪢",
      title: "途中で、筋が途切れた",
      quality: 0.4,
      when: { matches: [1] },
      narration:
        "数字の一部は合っていましたが、資料の途中で、直し方と結論が食い違っていました。担当者からは追加の質問が届きました。「結局、ふだん稼ぐ力は、いくらと見ればよいのでしょうか？」",
      mentor:
        "一部は正しく直せていたのに、途中で矢印が切れてしまったね。**直し方・読み・伝え方がつながっていないと、どの数字も信じてもらえない**の。「この数字は、どの直し方から出た？」をもう一度確かめてみて。",
    },
    {
      id: "scattered",
      emoji: "🌀",
      title: "数字がバラバラに並んだだけ",
      quality: 0.1,
      narration: `${fmt(OPERATING_47)}万円、${fmt(NORMAL_OPERATING)}万円、${fmt(ALL_ADDBACK)}万円。資料の中で数字が行ったり来たりして、担当者からの返事はしばらく途絶えました。社長が心配そうに聞きます。「向こうは、うちの利益をいくらと見たんだ？」`,
      mentor:
        "一つひとつの数字には理由があるのに、**どれも前の話とつながっていない**。正常収益力は、直し方を決めて、その直し方で一本の橋を架けること。違う道をもう一度試してみよう。",
    },
  ],
};
