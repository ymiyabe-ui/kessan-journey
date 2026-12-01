/**
 * 「決算書の旅」のデータ型。
 * ステージの中身はすべてここの型に沿った「データ」で書き、画面側は型で描き分ける。
 * → ステージを足すときは src/data/stages/ にファイルを足すだけで済む。
 */

// ───────── 登場人物 ─────────
export type CharacterId = "mentor" | "you" | "owner" | "narrator";
export type Mood = "normal" | "smile" | "think" | "surprise" | "proud" | "worry";

export interface Line {
  who: CharacterId;
  /** 本文。**強調** / [[用語キー]] / {name} {san} が使える（src/lib/text.tsx） */
  text: string;
  mood?: Mood;
}

// ───────── 場面（シーン）─────────
export interface StoryScene {
  kind: "story";
  id: string;
  /** 場所。例：「水瀬町 ─ みなせM&Aアドバイザリー」 */
  place: string;
  /** 時間帯。例：「入社初日 午前9:00」 */
  time?: string;
  lines: Line[];
}

export type CalloutTone = "point" | "why" | "example" | "warn";

export interface CompareSide {
  label: string;
  emoji?: string;
  items: string[];
  note?: string;
}

export interface ChainNode {
  label: string;
  emoji?: string;
  tone?: "normal" | "goal" | "bad";
  /** true なら「手前のノードからここへのつながり」が切れている */
  broken?: boolean;
  /** 手前からの矢印に添える言葉（既定は「だから」） */
  linkLabel?: string;
}

export interface MapSchool {
  name: string;
  gist: string;
  /** 「この章」「第3章で深掘り」など、旅の中での位置づけ */
  tag?: string;
}

export interface MapRegion {
  name: string;
  emoji: string;
  tagline: string;
  tone: "sea" | "lantern" | "sky";
  schools: MapSchool[];
}

export interface ForceItem {
  name: string;
  emoji: string;
  /** その力のひとこと説明 */
  gist: string;
  /** 強さの目安（具体例の場面で使う） */
  level?: "high" | "mid" | "low";
  /** 具体例（ひだまり亭ならどうか、など） */
  note?: string;
}

export interface LadderStep {
  /** 頭文字（V・R・I・O など） */
  letter: string;
  name: string;
  question: string;
  /** 「いいえ」だったときの結論 */
  no: string;
  /** ひだまり亭などの具体例 */
  example?: string;
}

export interface MatrixRow {
  name: string;
  emoji: string;
  /** columns と同じ順番の判定 */
  marks: ("yes" | "no" | "maybe")[];
  verdict: string;
  tone: "good" | "mid" | "bad";
  note?: string;
}

export interface QuadCell {
  /** 頭文字や記号（S・W・O・T、S×O など） */
  tag: string;
  name: string;
  /** 出どころ・位置づけ（「第5章の武器」など） */
  from?: string;
  /** 中身（短い項目を並べる） */
  items: string[];
  tone: "sea" | "coral" | "lantern" | "sky";
}

// ───────── 決算書の部品 ─────────
/**
 * 損益計算書（P/L）のもとになる数字。段ごとの利益は持たず、lib/pl.ts が計算する
 * （各段の差引が必ず合うようにするため）。単位はブロックの unit で決める。
 */
export interface PLFigures {
  /** 売上高 */
  sales: number;
  /** 売上原価 */
  cogs: number;
  /** 販売費及び一般管理費（販管費） */
  sga: number;
  /** 営業外収益 */
  nonOpIncome: number;
  /** 営業外費用 */
  nonOpExpense: number;
  /** 特別利益 */
  extraGain: number;
  /** 特別損失 */
  extraLoss: number;
  /** 法人税等 */
  tax: number;
}

/** P/Lの段（入力の行と、計算で出す利益の行） */
export type PLRowKey =
  | keyof PLFigures
  | "gross"
  | "operating"
  | "ordinary"
  | "pretax"
  | "net";

/** 3期比較などで並べる指標 */
export type PLMetric = PLRowKey | "grossMargin" | "operatingMargin" | "netMargin";

export interface CardItem {
  emoji: string;
  title: string;
  /** 見出しの下の小さな添え書き */
  sub?: string;
  text: string;
  tone?: "sea" | "lantern" | "coral" | "sky";
}

/** B/Sの箱の1つのまとまり（流動資産・固定負債・純資産 など）。合計は items から計算する */
export interface BSGroup {
  label: string;
  kind: "asset" | "liability" | "equity";
  items: { label: string; value: number }[];
  /** 箱の中に小さく添える言葉 */
  note?: string;
}

/** お金の橋の1本の足し引き */
export interface BridgeStep {
  label: string;
  /** 足すならプラス、引くならマイナス */
  value: number;
  note?: string;
  /** 区分の小さな札（「営業」「投資」など） */
  tag?: string;
}

/** 値段の幅の帯の1行（方法ごとの、低め〜高め）。low と high が同じなら点で出す */
export interface RangeRow {
  label: string;
  /** 見出しの下に小さく出す言葉（「持っているもの ＋ 稼ぐ力の2〜4年分」など） */
  sub?: string;
  low: number;
  high: number;
  tone?: "sea" | "lantern" | "coral" | "sky";
}

/** 指標の表の1行。値は figures.ts で company.ts から計算して入れる（null は「—」） */
export interface RatioRow {
  label: string;
  /** 見出しの下に小さく出す式（「営業利益 ÷ 売上高」など） */
  formula?: string;
  values: (number | null)[];
  /** 値の単位。"%" は小数1桁、"万円" は3桁カンマ（既定 "%"） */
  unit?: "%" | "万円";
  /** 上がるのが良いか、下がるのが良いか。矢印の色を良し悪しで出し分ける（なしは中立） */
  better?: "up" | "down";
  strong?: boolean;
}

export type Block =
  | { type: "p"; text: string }
  | {
      type: "ratios";
      title?: string;
      /** 列の見出し（期、または会社） */
      columns: string[];
      rows: RatioRow[];
      /** 右端に、値のある最初の列から最後の列への動きの矢印を出す（期を並べるとき） */
      trend?: boolean;
      caption?: string;
    }
  | {
      type: "bridge";
      title?: string;
      unit: string;
      /** 始まりの数字 */
      start: { label: string; value: number; note?: string };
      /** 足し引き（上から順に） */
      steps: BridgeStep[];
      /** 終わりの数字の呼び名。値は start ＋ steps の合計で計算する */
      end: { label: string; note?: string };
      caption?: string;
    }
  | {
      type: "bsbox";
      title?: string;
      unit: string;
      /** 左（資産）。上から順に積む */
      left: BSGroup[];
      /** 右（負債・純資産）。上から順に積む */
      right: BSGroup[];
      /** 目立たせるまとまり（label で指定） */
      highlight?: string[];
      /** 内訳の一覧を出すか（既定：出す） */
      showItems?: boolean;
      caption?: string;
    }
  | {
      type: "range";
      title?: string;
      unit: string;
      /** 方法ごとの幅（上から順に） */
      rows: RangeRow[];
      /** 縦の点線で示す目印（社長の期待など） */
      markers?: { label: string; value: number }[];
      /** 色の帯で示す幅（伝える幅など） */
      band?: { label: string; low: number; high: number };
      caption?: string;
    }
  | { type: "cards"; title?: string; items: CardItem[]; caption?: string }
  | {
      type: "plstairs";
      title?: string;
      /** 金額の単位（「万円」「円」など） */
      unit: string;
      figures: PLFigures;
      /** 行の呼び名を差し替える（たとえ話で「材料費」と呼ぶ、など） */
      labels?: Partial<Record<PLRowKey, string>>;
      /** 行に添える短い説明 */
      notes?: Partial<Record<PLRowKey, string>>;
      /** 出さない行（0 の行を省く、など）。利益の行は省けない */
      hide?: (keyof PLFigures)[];
      /** 目立たせる行 */
      highlight?: PLRowKey[];
      /** 数字を入れて動かせる行。ここにある行は入力欄になる */
      editable?: (keyof PLFigures)[];
      /** editable のとき、法人税等を「税引前利益 × この率」で計算し直す */
      taxRate?: number;
      caption?: string;
    }
  | {
      type: "periods";
      title?: string;
      unit: string;
      /** 列の見出し（左から古い順） */
      columns: string[];
      /** 列ごとのP/L（columns と同じ順） */
      figures: PLFigures[];
      rows: { metric: PLMetric; label?: string; strong?: boolean }[];
      caption?: string;
    }
  | {
      type: "drill";
      title?: string;
      question: string;
      /** 計算に使う材料 */
      given?: { label: string; value: string }[];
      /** 正解（計算で出した値を入れる） */
      answer: number;
      unit: string;
      /** 正解とみなす幅（既定 0） */
      tolerance?: number;
      /** 答えを見せるときの小数の桁数（既定 0） */
      decimals?: number;
      hint?: string;
      explanation: string;
    }
  | { type: "callout"; tone: CalloutTone; title: string; text: string }
  | { type: "compare"; left: CompareSide; right: CompareSide; caption?: string }
  | { type: "chain"; title?: string; nodes: ChainNode[]; caption?: string }
  | { type: "map"; title?: string; regions: MapRegion[] }
  | { type: "ladder"; title?: string; steps: LadderStep[]; goal: { label: string; text: string } }
  | { type: "matrix"; title?: string; columns: string[]; rows: MatrixRow[] }
  | {
      type: "quad";
      title?: string;
      /** 行の見出し（上・下） */
      rows: [string, string];
      /** 列の見出し（左・右） */
      cols: [string, string];
      /** 左上・右上・左下・右下の順 */
      cells: [QuadCell, QuadCell, QuadCell, QuadCell];
      caption?: string;
    }
  | {
      type: "forces";
      title?: string;
      center: ForceItem;
      /** 順番は 新規参入・売り手・買い手・代替品 */
      forces: [ForceItem, ForceItem, ForceItem, ForceItem];
    }
  | { type: "clash"; title?: string; items: { a: string; b: string; result: string }[] }
  | { type: "mentor"; text: string; mood?: Mood }
  | { type: "list"; style: "bullet" | "number" | "check"; title?: string; items: string[] }
  | { type: "formula"; parts: { label: string; sub?: string }[]; ops: string[]; caption?: string };

export interface ExplainScene {
  kind: "explain";
  id: string;
  eyebrow: string;
  title: string;
  blocks: Block[];
}

export interface TermsScene {
  kind: "terms";
  id: string;
  title: string;
  intro: Line[];
  /** 用語集のキー */
  terms: string[];
}

export interface ChoiceOption {
  id: string;
  emoji: string;
  label: string;
  detail?: string;
  /** ストーリー組み立て図に出す短いラベル */
  short: string;
  /** これまでの選択の id が全部そろっていれば「つながった」 */
  requires?: string[];
  /** つながった（または最初の一手の）ときの先輩（千秋さん）の反応 */
  reaction: string;
  /** つながらなかったときの反応 */
  mismatchReaction?: string;
  /** 最初の一手の評価（見た目の色分け用） */
  start?: "good" | "ok" | "weak";
}

export interface ChoiceStep {
  id: string;
  /** 組み立て図の見出し。例：「誰に」 */
  nodeLabel: string;
  title: string;
  question: string;
  options: ChoiceOption[];
}

export interface ChoiceEnding {
  id: string;
  emoji: string;
  title: string;
  /** 0〜1。星の判定に使う */
  quality: number;
  /** お店のその後（語り） */
  narration: string;
  /** 先輩（千秋さん）の講評 */
  mentor: string;
  /** 上から順に評価し、最初に当てはまったものを採用（when なしは最後の受け皿） */
  when?: { firstPick?: string[]; matches?: number[] };
}

export interface ChoiceScene {
  kind: "choice";
  id: string;
  title: string;
  /** 状況説明 */
  intro: string;
  /** 観察メモ（判断材料） */
  notes: string[];
  mentorIntro: string;
  /** 結末の「その後」の見出し（既定：「その後」） */
  afterLabel?: string;
  steps: ChoiceStep[];
  endings: ChoiceEnding[];
}

export interface QuizOption {
  text: string;
  /** その選択肢を選んだときに出すひとこと（正解でも不正解でも） */
  feedback: string;
}

export interface QuizQuestion {
  id: string;
  scenario?: string;
  question: string;
  options: QuizOption[];
  answer: number;
  explanation: string;
}

export interface QuizScene {
  kind: "quiz";
  id: string;
  title: string;
  intro: string;
  questions: QuizQuestion[];
}

export interface SummaryScene {
  kind: "summary";
  id: string;
  title: string;
  points: { title: string; text: string }[];
  why: { title: string; text: string };
  /** 面接で言える一言（30〜60秒で言える長さ） */
  interview?: { question: string; answer: string };
  mentor: Line[];
}

export type Scene =
  | StoryScene
  | ExplainScene
  | TermsScene
  | ChoiceScene
  | QuizScene
  | SummaryScene;

// ───────── ステージ ─────────
export type StageId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Perspective {
  icon: string;
  name: string;
  tagline: string;
  description: string;
  /** 日常で使うときの3つの問い */
  checks: string[];
}

export interface ClearInfo {
  perspective: Perspective;
  mentor: Line[];
  /** 次のステージの予告 */
  teaser: string;
}

export interface Stage {
  id: StageId;
  title: string;
  subtitle: string;
  /** 学ぶ理論 */
  theme: string;
  icon: string;
  /** 差し色（CSSカラー） */
  accent: string;
  blurb: string;
  goals: string[];
  minutes: number;
  /** このステージで出会う用語（用語集のキー） */
  termKeys: string[];
  /** 公開前のステージで見せる、出会う予定の用語ラベル */
  termPreview: string[];
  status: "ready" | "coming";
  /** 最終総合ステージか（表示を「第N章」でなく「最終ステージ」にする） */
  final?: boolean;
  scenes: Scene[];
  clear: ClearInfo;
}

// ───────── 用語集 ─────────
export interface GlossaryEntry {
  key: string;
  term: string;
  reading: string;
  english?: string;
  stage: StageId;
  /** かみ砕いた説明 */
  plain: string;
  /** 日常のたとえ */
  everyday: string;
  /** なぜ重要か（本質） */
  essence: string;
  /** この旅の舞台での例 */
  inStory: string;
}

// ───────── 保存データ（localStorage）─────────
export interface StageProgress {
  /** 続きから再開するときの場面番号 */
  sceneIndex: number;
  cleared: boolean;
  stars: number;
  choice?: { picks: string[]; quality: number; endingId: string };
  quiz?: { answers: number[]; correct: number; total: number };
  clearedAt?: string;
}

export interface SavedState {
  version: 1;
  playerName: string;
  /** プロローグを見終えたか */
  prologueSeen: boolean;
  startedAt: string | null;
  updatedAt: string | null;
  stages: Partial<Record<number, StageProgress>>;
  /** 出会った用語のキー */
  terms: string[];
}
