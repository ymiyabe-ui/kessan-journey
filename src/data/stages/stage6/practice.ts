import type { ChoiceScene, TermsScene } from "@/data/types";
import { MARKET_VALUE_47, RETIREMENT_OBLIGATION_47 } from "../../company";
import { formatManYen } from "../../../lib/pl";
import {
  BOOK_NET_ASSETS,
  CASH_47,
  DEBT_47,
  EBITDA_NORMAL_47,
  LOI_PRICE,
  MARKET_NET_ASSETS,
  MULTIPLE_HIGH,
  MULTIPLE_LOW,
  NORMAL_NET,
  NORMAL_OPERATING_47,
  OWNER_RULE_PRICE,
  OWNER_RULE_YEARS,
  PROPOSED_HIGH,
  PROPOSED_LOW,
} from "./figures";

const fmt = (n: number) => n.toLocaleString("ja-JP");
const proposed = `${formatManYen(PROPOSED_LOW).replace(/円$/, "")}〜${formatManYen(PROPOSED_HIGH)}`;

/** 用語：4つの見方に名前をつける */
export const termsScene: TermsScene = {
  kind: "terms",
  id: "s6-terms",
  title: "値段の見方に、名前をつけよう",
  intro: [
    {
      who: "mentor",
      mood: "smile",
      text: "今日の値段のつけ方に、名前をつけておこう。持っているものが時価純資産、稼ぐ力の何年分かが営業権、相場が類似会社比較法、将来のお金がDCF法。",
    },
    {
      who: "mentor",
      text: "買い手との面談でも、社長への説明でも出てくる言葉だよ。式と一緒に、「なぜ、その見方をするのか」まで言えるようにしておこう。",
    },
    { who: "you", mood: "smile", text: "はい！" },
  ],
  terms: ["jika-junshisan", "eigyoken", "ruiji-kaisha-hikaku", "dcf"],
};

/** 実践：社長に、値段をどう伝えるか（分岐あり） */
export const choiceScene: ChoiceScene = {
  kind: "choice",
  id: "s6-practice",
  title: "社長に、値段をどう伝える？",
  intro: `あおさぎ機工の意向表明書が届く前に、社長に値段の目安を伝える日。社長が言います。「同業の仲間は、純資産に利益の${OWNER_RULE_YEARS}年分が相場だと言っていた。${formatManYen(OWNER_RULE_PRICE)}にはなるだろう？」。千秋さんが、あなたに言います。「{san}、社長への伝え方を組み立ててみて」`,
  notes: [
    `時価純資産は${fmt(MARKET_NET_ASSETS)}万円（帳簿の純資産${formatManYen(BOOK_NET_ASSETS)}を、土地・保険・使っていない機械・退職金の約束で直したもの）。`,
    `正常収益力は${fmt(NORMAL_OPERATING_47)}万円（利息と税金を払う前）。払ったあとの、ふだんの税引後の利益は${fmt(NORMAL_NET)}万円。`,
    `直したEBITDAは${fmt(EBITDA_NORMAL_47)}万円。借入${fmt(DEBT_47)}万円・現金${fmt(CASH_47)}万円・保険の解約返戻金${fmt(MARKET_VALUE_47.insuranceSurrender)}万円・退職金の約束${fmt(RETIREMENT_OBLIGATION_47)}万円。`,
    `営業権の年数は、中小M&Aガイドラインの参考資料では通常1〜3年、成約1,800件の分析では3〜4年がいちばん多い。倍率は${MULTIPLE_LOW}〜${MULTIPLE_HIGH}倍とする。`,
  ],
  mentorIntro:
    "正解当てじゃないよ。**選んだ一手が、前の一手と「だから」でつながるか**を見てね。読みが筋でつながるほど、矢印が光るよ。",
  afterLabel: "その後の、話の行方",
  steps: [
    {
      id: "how",
      nodeLabel: "物差し",
      title: "ステップ1 ── 値段を、何で出す？",
      question: "説明の土台です。かわせみ精工の値段を、どんな物差しで出しますか？",
      options: [
        {
          id: "multi",
          emoji: "🧭",
          label: "時価純資産・年買法・倍率法の3つで出し、重ねて幅にする",
          short: "3つの見方で重ねる",
          start: "good",
          reaction:
            "いい物差しだね。見方ごとに見ているものが違うから、**重ねると、どこに値段が落ちそうか**が見えてくるよ。",
        },
        {
          id: "five",
          emoji: "🖐️",
          label: `社長の言う「純資産に利益の${OWNER_RULE_YEARS}年分」で、時価純資産に正常収益力${fmt(NORMAL_OPERATING_47)}万円の${OWNER_RULE_YEARS}年分を足す`,
          short: `純資産＋利益${OWNER_RULE_YEARS}年分`,
          start: "ok",
          reaction:
            "社長の言葉を大事にする姿勢はいいね。でも、その利益と年数でいいのかな。…このまま進めて、結果を見てみよう。",
        },
        {
          id: "book",
          emoji: "📘",
          label: `帳簿の純資産${formatManYen(BOOK_NET_ASSETS)}を、そのまま値段にする`,
          short: "帳簿の純資産のまま",
          start: "weak",
          reaction: "帳簿は確かな数字だね。でも、土地は昔の値段のまま、稼ぐ力も入っていないよ。進めてみよう。",
        },
      ],
    },
    {
      id: "read",
      nodeLabel: "読み",
      title: "ステップ2 ── 値段を、どう読む？",
      question: "ステップ1の物差しと「だから」でつながる読みはどれでしょう？",
      options: [
        {
          id: "r-range",
          emoji: "📏",
          label: `おおよそ${proposed}。${formatManYen(OWNER_RULE_PRICE)}には、どの見方でも届かない`,
          short: proposed,
          requires: ["multi"],
          reaction: `つながった！ 3つの見方を重ねたから、**値段が落ちそうな幅と、${formatManYen(OWNER_RULE_PRICE)}が届かない理由**が両方見えたね。`,
          mismatchReaction:
            "読みは正しいの。でも、ステップ1の物差しからは、この幅は出てこない。一つの式だけで計算したのに、急に3つの見方の幅を言うと、筋がねじれてしまうよ。",
        },
        {
          id: "r-two",
          emoji: "🎯",
          label: `${fmt(MARKET_NET_ASSETS)} ＋ ${fmt(NORMAL_OPERATING_47)} × ${OWNER_RULE_YEARS} ＝ ${formatManYen(OWNER_RULE_PRICE)}。社長の見立てどおり`,
          short: `${formatManYen(OWNER_RULE_PRICE)}で見立てどおり`,
          requires: ["five"],
          reaction: `その式なら、計算は合っている。…でも、${fmt(NORMAL_OPERATING_47)}万円は利息も税金も払う前のもうけで、${OWNER_RULE_YEARS}年分も、よく使われる年数より長いの。`,
          mismatchReaction: `物差しとつながらない読みだね。それに、${formatManYen(OWNER_RULE_PRICE)}は、利息も税金も払う前のもうけを長い年数で掛けた数字だよ。`,
        },
        {
          id: "r-book",
          emoji: "🧾",
          label: `${formatManYen(BOOK_NET_ASSETS)}が、かわせみ精工の値段`,
          short: `${formatManYen(BOOK_NET_ASSETS)}が値段`,
          requires: ["book"],
          reaction:
            "帳簿のままなら、筋は通っている。でも、土地の含み益も、稼ぐ力も入っていない。社長の会社を、安く見積もりすぎているかもしれないよ。",
          mismatchReaction: "物差しとつながらない読みだね。それに、帳簿の純資産だけでは、稼ぐ力が抜け落ちるよ。",
        },
      ],
    },
    {
      id: "tell",
      nodeLabel: "伝え方",
      title: "ステップ3 ── 社長に、どう伝える？",
      question: "最後は、社長への伝え方です。ここまでの2つの選択と「だから」でつながる伝え方を選んでください。",
      options: [
        {
          id: "honest",
          emoji: "🤝",
          label: `3つの見方の幅と根拠を並べて見せ、${formatManYen(OWNER_RULE_PRICE)}との差も理由つきで伝える。幅の上を目指す作戦（買い手の候補・条件）も一緒に話す`,
          short: "幅と根拠と、上を目指す作戦",
          requires: ["multi", "r-range"],
          reaction:
            "来たね！ 物差し → 読み → 伝え方が、全部「だから」でつながった。**期待とのずれを先に根拠で埋め、上を目指す道まで**示せたよ。",
          mismatchReaction:
            "伝え方は立派。でも、ここまでの物差しと読みが、この説明を支えていないの。「その幅は、どこから？」と聞かれたときに答えられないよ。",
        },
        {
          id: "please",
          emoji: "🎉",
          label: `「${formatManYen(OWNER_RULE_PRICE)}を目指しましょう」と、社長の期待どおりに伝える`,
          short: `${formatManYen(OWNER_RULE_PRICE)}を目指す`,
          requires: ["five", "r-two"],
          reaction: `${formatManYen(OWNER_RULE_PRICE)}と読んだなら、筋は通っている。…でも、買い手は必ず、自分の物差しで値段を出してくる。期待が高いほど、届いた値段との差に社長は傷つくよ。`,
          mismatchReaction: "前の読みとつながらない伝え方だね。それに、根拠のない期待は、あとで社長を傷つけるよ。",
        },
        {
          id: "flat",
          emoji: "📌",
          label: `「${formatManYen(BOOK_NET_ASSETS)}です」と、一つの数字で言い切る`,
          short: `${formatManYen(BOOK_NET_ASSETS)}と言い切る`,
          requires: ["book", "r-book"],
          reaction: `${formatManYen(BOOK_NET_ASSETS)}と読んだなら、筋は通っている。でも、一つの数字は交渉の余地をなくすし、社長の会社の本当の力も伝えそこねているよ。`,
          mismatchReaction: "前の読みとつながらない伝え方だね。それに、一つの数字で言い切ると、交渉の余地をなくすよ。",
        },
      ],
    },
  ],
  endings: [
    {
      id: "great",
      emoji: "🌟",
      title: "根拠のある幅を、社長と握れた",
      quality: 1,
      when: { firstPick: ["multi"], matches: [2] },
      narration: `社長は長いあいだ、3本の帯をじっと見ていました。「${formatManYen(OWNER_RULE_PRICE)}は、夢だったか」。それから、少し笑って言いました。「だが、根拠があると、家内にも説明しやすい。土地の値上がりも、社員の退職金も、ちゃんと数えてくれているしな」。1か月後、あおさぎ機工から届いた意向表明書の金額は、${formatManYen(LOI_PRICE)}。幅の中でした。担当者は、こう書き添えていました。「来月の当社の役員会で、かわせみ精工さんのことを、みなせM&Aアドバイザリーさんから直接ご説明いただけないでしょうか」`,
      mentor:
        "完璧。見方ごとの根拠を重ねて、社長の期待との差まで先に話せたね。社長と幅を握れていたから、意向表明の金額も落ち着いて受け止めてもらえた。次は最終ステージ。あおさぎ機工の役員会で、かわせみ精工の3期分の決算書と値段の根拠を、**3分で説明する**よ。",
    },
    {
      id: "linked-off",
      emoji: "🧩",
      title: "筋は通った。でも、物差しがずれていた",
      quality: 0.66,
      when: { matches: [2] },
      narration: `説明には筋が通っていて、社長も「なるほど」と聞いてくれました。けれど1か月後、あおさぎ機工から届いた意向表明書の金額は${formatManYen(LOI_PRICE)}。社長が聞いていた数字とは、大きく違っていました。社長は黙り込み、「どうして、最初に言ってくれなかった」とつぶやきました。`,
      mentor:
        "矢印はつながっているの。でも、**一つの式だけでは、見えるものが限られる**。帳簿のままでも、社長が聞いてきた式でも、値段の幅は映らない。3つの見方で重ねよう。",
    },
    {
      id: "half",
      emoji: "🪢",
      title: "途中で、筋が途切れた",
      quality: 0.4,
      when: { matches: [1] },
      narration: "数字の一部は合っていましたが、説明の途中で、物差しと結論が食い違っていました。社長は首をかしげて言いました。「結局、うちはいくらなんだ？」",
      mentor:
        "一部は正しく出せていたのに、途中で矢印が切れてしまったね。**物差し・読み・伝え方がつながっていないと、どの数字も信じてもらえない**の。「この数字は、どの見方から出た？」をもう一度確かめてみて。",
    },
    {
      id: "scattered",
      emoji: "🌀",
      title: "数字がバラバラに並んだだけ",
      quality: 0.1,
      narration: `${formatManYen(BOOK_NET_ASSETS)}、${formatManYen(OWNER_RULE_PRICE)}、${proposed}。説明の中で数字が行ったり来たりして、社長はだんだん不安な顔になりました。「…家内に、何と言えばいいんだ」`,
      mentor:
        "一つひとつの数字には理由があるのに、**どれも前の話とつながっていない**。値段の目安は、物差しを決めて、その物差しで幅を出し、その幅で伝えること。違う道をもう一度試してみよう。",
    },
  ],
};
