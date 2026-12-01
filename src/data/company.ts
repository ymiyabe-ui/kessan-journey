import type { PLFigures } from "./types";

/**
 * 物語の会社「かわせみ精工」の決算書（すべて架空。単位は万円）。
 * 章をまたいで同じ数字を使うので、数字はここだけに書き、章のデータはここから読む。
 * 数字を変えたら `npm test`（tests/numbers.test.ts）で検算する。
 *
 * 会社の設定：水瀬町の川沿いの町工場。金属部品の切削加工。創業は先代（社長の父）、
 * いまの川瀬社長（68歳）は二代目。社員18名。娘は別の仕事をしていて継がない。
 * 第47期が直前期（いちばん新しい決算）。
 */

export const PERIODS = ["第45期", "第46期", "第47期"] as const;
export const PERIOD_NOTE = ["3期前", "2期前", "直前期"] as const;

/**
 * P/L（3期分）。
 * 筋書き：売上は少しずつ伸びている（2.7億→3億）。ただ材料の値上がりで粗利率が下がり（27%→25%）、
 * 本業のもうけ（営業利益）は約1,200万円で横ばい。第47期は使っていない土地を売った「一度きり」の
 * 売却益800万円が特別利益に入り、当期純利益だけが前の期のほぼ倍に見える。
 * 法人税等は、学習用にざっくり「税引前利益の3割」としている。
 */
export const KAWASEMI_PL: Record<(typeof PERIODS)[number], PLFigures> = {
  第45期: {
    sales: 27000,
    cogs: 19710,
    sga: 6100,
    nonOpIncome: 40,
    nonOpExpense: 300,
    extraGain: 0,
    extraLoss: 0,
    tax: 279,
  },
  第46期: {
    sales: 28500,
    cogs: 21090,
    sga: 6200,
    nonOpIncome: 50,
    nonOpExpense: 280,
    extraGain: 0,
    extraLoss: 0,
    tax: 294,
  },
  第47期: {
    sales: 30000,
    cogs: 22500,
    sga: 6300,
    nonOpIncome: 60,
    nonOpExpense: 260,
    extraGain: 800,
    extraLoss: 0,
    tax: 540,
  },
};

export const KAWASEMI_PL_LIST: PLFigures[] = PERIODS.map((p) => KAWASEMI_PL[p]);
export const LATEST_PL = KAWASEMI_PL.第47期;

/** 第47期の、特別利益の中身 */
export const LAND_SALE = {
  /** 売った土地の帳簿の値段（簿価） */
  bookValue: 400,
  /** 売れた値段 */
  price: 1200,
  /** 売却益 ＝ 売れた値段 − 簿価（P/Lの特別利益と一致させる） */
  gain: 800,
};

/** 減価償却費（第47期）。第5章の EBITDA、第3章の C/F で使う */
export const DEPRECIATION_47 = 1100;

/**
 * 第46期の減価償却費と設備投資（本文には出さない）。第45期末のB/Sを、
 * 第46期の現金の動きとつじつまが合うように作るために置いている（tests で確かめる）。
 */
export const DEPRECIATION_46 = 1050;
export const CAPEX_46 = 950;

// ───────── 貸借対照表（B/S）。第2章・第3章で使う ─────────

export interface BSFigures {
  // 流動資産
  cash: number; // 現金預金
  receivables: number; // 売上債権（売掛金・受取手形）
  inventory: number; // 棚卸資産（在庫）
  otherCurrentAssets: number;
  // 固定資産
  buildingsMachinery: number; // 建物・機械装置（減価償却するもの）
  land: number; // 土地（簿価）
  insuranceReserve: number; // 保険積立金
  otherFixedAssets: number;
  // 流動負債
  payables: number; // 仕入債務（買掛金・支払手形）
  shortTermDebt: number; // 短期借入金（1年内に返す分を含む）
  accrued: number; // 未払金・未払費用
  incomeTaxPayable: number; // 未払法人税等
  otherCurrentLiabilities: number;
  // 固定負債
  longTermDebt: number; // 長期借入金
  otherFixedLiabilities: number;
  // 純資産
  capital: number; // 資本金
  retainedEarnings: number; // 利益剰余金
}

/**
 * 第45期末・第46期末・第47期末（直前期の決算日）。配当はしていない。
 * 第45期末は第4章の3期比較のために足したもの。利益剰余金は 第46期末7,740 − 第46期の純利益686 ＝ 7,054。
 * 借入は毎年1,000ずつ返しているので 11,000（短期1,200・長期9,800）。現金4,494は、第46期の
 * 現金の動き（営業＋1,546、設備投資−950、保険−100、返済−1,000 ＝ −504）から逆算した。
 */
export const KAWASEMI_BS: { 第45期: BSFigures; 第46期: BSFigures; 第47期: BSFigures } = {
  第45期: {
    cash: 4494,
    receivables: 4500,
    inventory: 2400,
    otherCurrentAssets: 300,
    buildingsMachinery: 7100,
    land: 3400,
    insuranceReserve: 1000,
    otherFixedAssets: 400,
    payables: 2900,
    shortTermDebt: 1200,
    accrued: 900,
    incomeTaxPayable: 140,
    otherCurrentLiabilities: 400,
    longTermDebt: 9800,
    otherFixedLiabilities: 200,
    capital: 1000,
    retainedEarnings: 7054,
  },
  第46期: {
    cash: 3990,
    receivables: 4700,
    inventory: 2500,
    otherCurrentAssets: 300,
    buildingsMachinery: 7000,
    land: 3400,
    insuranceReserve: 1100,
    otherFixedAssets: 400,
    payables: 3000,
    shortTermDebt: 1200,
    accrued: 900,
    incomeTaxPayable: 150,
    otherCurrentLiabilities: 400,
    longTermDebt: 8800,
    otherFixedLiabilities: 200,
    capital: 1000,
    retainedEarnings: 7740,
  },
  第47期: {
    cash: 4200,
    receivables: 5000,
    inventory: 2600,
    otherCurrentAssets: 300,
    buildingsMachinery: 7300,
    land: 3000,
    insuranceReserve: 1200,
    otherFixedAssets: 400,
    payables: 3200,
    shortTermDebt: 1200,
    accrued: 900,
    incomeTaxPayable: 300,
    otherCurrentLiabilities: 400,
    longTermDebt: 7800,
    otherFixedLiabilities: 200,
    capital: 1000,
    retainedEarnings: 9000,
  },
};

/** 第47期のキャッシュフロー計算書（間接法を、学習用に簡略化したもの） */
export const KAWASEMI_CF_47 = {
  operating: {
    pretax: 1800, // 税引前当期純利益
    depreciation: 1100, // 減価償却費（お金が出ていかない費用なので足し戻す）
    gainOnLandSale: -800, // 土地の売却益（お金の入りは投資CFで数えるので引く）
    receivablesChange: -300, // 売上債権が増えた分（まだ入金されていない）
    inventoryChange: -100, // 在庫が増えた分
    payablesChange: 200, // 仕入債務が増えた分（まだ払っていない）
    taxPaid: -390, // 法人税等の支払額
  },
  investing: {
    capex: -1400, // 機械の購入
    landSale: 1200, // 土地の売却による収入
    insurance: -100, // 保険積立金の積み増し
  },
  financing: {
    debtRepayment: -1000, // 長期借入金の返済
  },
};

// ───────── 第5章：M&Aの目で読み直す ─────────

/**
 * 第47期の販管費（6,300）の内訳。合計は KAWASEMI_PL.第47期.sga と一致させる（tests で確かめる）。
 * 工場で働く職人の給料・機械の減価償却費の大部分は、売上原価（製造原価）の側に入っている。
 */
export const SGA_47 = {
  officerPay: 1800, // 役員報酬（川瀬社長ひとり。月150万円）
  salaries: 1500, // 給料・賞与（事務・営業の社員）
  welfare: 500, // 法定福利費など
  freight: 600, // 運賃（部品の配送）
  vehicle: 300, // 車両費（社長の車200・営業の車100）
  entertainment: 150, // 交際費（取引先との付き合い100・社長の私的な付き合い50）
  rentUtilities: 400, // 地代家賃・水道光熱など
  other: 1050, // その他
};

/**
 * 正常収益力の調整（第47期）。社長がいなくなったあと、買い手（あおさぎ機工）のもとで、ふつうに続けたときの姿に直す。
 * - 社長の報酬：あおさぎ機工が部長クラスの役員を社長として送る考えで、その報酬は年1,200万円の見込み。差だけを直す
 * - 社長のための経費：会社名義の車（通勤・休日にも使う）と、昔からのゴルフ仲間との付き合い。買い手のもとでは要らない
 * - 退職金の約束：先代が作った退職金の規程があるが、辞めた人が出た年に払った分を費用にするだけ（引当金なし）。
 *   社員が1年働くごとに増える約束の額（年150ほど）が、P/Lに載っていない。第47期は辞めた人がいない
 */
export const NORMALIZATION_47 = {
  /** 後任の社長に払う見込みの報酬 */
  successorPay: 1200,
  /** 会社名義の社長の車（SGA_47.vehicle の内数） */
  ownerCar: 200,
  /** 社長の私的な付き合い（SGA_47.entertainment の内数） */
  ownerEntertainment: 50,
  /** 退職金の約束の、毎年の増え分（決算書に載っていない費用） */
  retirementAccrual: 150,
};

/**
 * 退職金の約束（第47期末）。今、社員18人が全員自分から辞めたら払う額（期末自己都合要支給額。
 * 中小企業の会計に関する指針が示す簡便な方法）。B/Sには載っていない＝簿外債務。
 */
export const RETIREMENT_OBLIGATION_47 = 2000;

/** 社長が個人保証をつけている借入（第47期末の短期・長期借入金のすべて ＝ 9,000） */
export const GUARANTEED_DEBT_47 = KAWASEMI_BS.第47期.shortTermDebt + KAWASEMI_BS.第47期.longTermDebt;

// ───────── 第6章：値段をつける ─────────

/**
 * 第47期末のB/Sを、今の値段に直すための数字（時価純資産）。
 * - 土地：残っている土地はすべて工場の土地（使っていない土地は第47期に売った）。先代が昭和の終わりに買った。
 *   近くの土地の取引の値段や公示地価などから見積もった、今の値段
 * - 保険積立金：社長を被保険者とする生命保険。払った保険料の一部を資産に載せている。今解約したら戻るお金（解約返戻金）
 * - 使っていない機械：第47期に1,400万円の機械と入れ替えた古い機械。捨てずに倉庫に置いてある（建物・機械装置の内数）。
 *   売っても値はつかないので、今の値段は0とする。使い続けている機械は、帳簿の値段のまま置く
 * - 含み益にかかる税金は、学習用に省く（本文で断る）
 */
export const MARKET_VALUE_47 = {
  /** 工場の土地の今の値段（帳簿は KAWASEMI_BS.第47期.land ＝ 3,000） */
  land: 5500,
  /** 保険の解約返戻金（帳簿は KAWASEMI_BS.第47期.insuranceReserve ＝ 1,200） */
  insuranceSurrender: 1500,
  /** 使っていない古い機械の、帳簿の値段（KAWASEMI_BS.第47期.buildingsMachinery の内数） */
  idleMachineBook: 300,
  /** 使っていない古い機械の、今の値段 */
  idleMachineNow: 0,
};

/**
 * 値段の目安を出すときの前提（第6章）。
 * - 営業権（年買法）は、ふだんの税引後の利益（正常収益力 − 利息など、から税金3割を引いたもの）の何年分か。
 *   年数は交渉で決まる。中小M&Aガイドライン（第3版）の参考資料2は「通常1年〜3年」、京都大学の研究（2023年、
 *   成約1,800件）は平均3.47年・3〜4年が最多。物語ではその間を取って2〜4年分で幅を出す
 * - EBITDAの倍率は、似た上場会社の倍率を、小さくて株を売り買いしにくい分だけ割り引いた、物語のための仮の数字（相場ではない）。
 *   同じ参考資料2は、非流動性ディスカウントを「30%程度」とするケースもある、としている
 * - 社長の「純資産に利益の5年分」は、税引前の正常収益力をそのまま5年分足したもの（高すぎる根拠として使う）
 */
export const VALUATION_47 = {
  /** 学習用の税率（第1章から使っている「税引前利益の3割」） */
  taxRate: 0.3,
  /** 営業権の年数（低め・高め） */
  goodwillYears: [2, 4] as [number, number],
  /** EBITDAの倍率（低め・高め。物語の仮の数字） */
  ebitdaMultiple: [5, 6] as [number, number],
  /** 社長が同業の仲間から聞いた「利益の5年分」 */
  ownerRuleYears: 5,
};

// ───────── 最終ステージ：買い手に説明する ─────────

/**
 * あおさぎ機工から届いた意向表明書（第6章の最高の結末）。社長に伝えた幅（1億〜1億5,000万円）の中。
 * 最終ステージでは、あおさぎ機工の役員会で、基本合意へ進み会社の中身を詳しく調べる段階（DD）に入るかを決める。
 */
export const DEAL = {
  /** 意向表明書の金額（株の値段） */
  loiPrice: 13000,
};

/**
 * 大口の注文（第3章・第4章）。取引先の大手メーカーから、来年から出したいと言われている注文。
 * 売上が2割増え、材料は先に買って、入金は2か月先。社長は、条件を詰めるときに値上げも頼むつもり。
 */
export const BIG_ORDER = {
  /** 売上の増え方 */
  salesIncreaseRate: 0.2,
  /** 売ってから入金までの月数 */
  collectionMonths: 2,
};

/** 合計の小さな関数（テストと画面の両方で使う） */
export const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);

export function bsTotals(b: BSFigures) {
  const currentAssets = b.cash + b.receivables + b.inventory + b.otherCurrentAssets;
  const fixedAssets = b.buildingsMachinery + b.land + b.insuranceReserve + b.otherFixedAssets;
  const currentLiabilities =
    b.payables + b.shortTermDebt + b.accrued + b.incomeTaxPayable + b.otherCurrentLiabilities;
  const fixedLiabilities = b.longTermDebt + b.otherFixedLiabilities;
  const netAssets = b.capital + b.retainedEarnings;
  return {
    currentAssets,
    fixedAssets,
    assets: currentAssets + fixedAssets,
    currentLiabilities,
    fixedLiabilities,
    liabilities: currentLiabilities + fixedLiabilities,
    netAssets,
    liabilitiesAndNetAssets: currentLiabilities + fixedLiabilities + netAssets,
  };
}

// ───────── 買い手の候補「あおさぎ機工」。第4章から ─────────

/**
 * 隣県〈葦原（あしはら）市〉の、食品工場向けの包装機・充填機の完成品メーカー（すべて架空）。
 * 部品の切削を外の町工場に頼んできたが、その町工場が後継ぎ難で次々にやめていくので、
 * 腕のいい職人を工場ごと迎えたい、というのがかわせみ精工に関心を持った理由。
 * 決算の時期は、かわせみ精工とほぼ同じ。第62期が直前期。
 *
 * 筋書き：売上は33億円で、かわせみ精工の約11倍。完成品なので材料の値上がりを売値に乗せられ、
 * 粗利率は30%で横ばい、営業利益率は5.5%→6.0%。新工場を借入で建てて受注を伸ばしており（増収率10%）、
 * 稼ぐ力と伸びる力はかわせみ精工より上。ただ倒れにくさ（自己資本比率・流動比率）は、かわせみ精工より薄い。
 */
export const AOSAGI = {
  name: "あおさぎ機工",
  city: "葦原市",
  employees: 160,
};

export const AOSAGI_PERIODS = ["第61期", "第62期"] as const;

export const AOSAGI_PL: Record<(typeof AOSAGI_PERIODS)[number], PLFigures> = {
  第61期: {
    sales: 300000,
    cogs: 210000,
    sga: 73500,
    nonOpIncome: 500,
    nonOpExpense: 2000,
    extraGain: 0,
    extraLoss: 0,
    tax: 4500,
  },
  第62期: {
    sales: 330000,
    cogs: 231000,
    sga: 79200,
    nonOpIncome: 600,
    nonOpExpense: 2400,
    extraGain: 0,
    extraLoss: 0,
    tax: 5400,
  },
};

/** あおさぎ機工 第62期末のB/S。借入金は12億5,000万円（新工場のため） */
export const AOSAGI_BS_62: BSFigures = {
  cash: 30000,
  receivables: 70000,
  inventory: 45000,
  otherCurrentAssets: 5000,
  buildingsMachinery: 100000,
  land: 35000,
  insuranceReserve: 5000,
  otherFixedAssets: 10000,
  payables: 50000,
  shortTermDebt: 45000,
  accrued: 15000,
  incomeTaxPayable: 3000,
  otherCurrentLiabilities: 7000,
  longTermDebt: 80000,
  otherFixedLiabilities: 4000,
  capital: 10000,
  retainedEarnings: 86000,
};
