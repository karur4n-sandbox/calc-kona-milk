export type NutrientAssessment = "positive" | "negative" | "neutral";

export type NutrientDescription = {
  role: string;
  assessment: NutrientAssessment;
};

export const NUTRIENT_DESCRIPTIONS: Record<string, NutrientDescription> = {
  // 基本
  エネルギー: {
    role: "体の活動や成長に必要なエネルギー源",
    assessment: "neutral",
  },
  たんぱく質: {
    role: "筋肉・臓器・血液など体の組織をつくる材料",
    assessment: "positive",
  },
  脂質: {
    role: "エネルギー源であり、脳や神経の発達に重要",
    assessment: "positive",
  },
  炭水化物: {
    role: "脳や体の主要なエネルギー源",
    assessment: "positive",
  },
  食塩相当量: {
    role: "乳児の未熟な腎臓に負担をかけるため控えめが望ましい",
    assessment: "negative",
  },
  コレステロール: {
    role: "細胞膜やホルモンの材料となる脂質成分",
    assessment: "neutral",
  },

  // ビタミン
  ビタミンA: {
    role: "視覚の発達・皮膚や粘膜の健康維持に必要",
    assessment: "positive",
  },
  ビタミンB1: {
    role: "糖質の代謝を助け、神経機能を正常に保つ",
    assessment: "positive",
  },
  ビタミンB2: {
    role: "成長促進・皮膚や粘膜の健康維持に関与",
    assessment: "positive",
  },
  ビタミンB6: {
    role: "たんぱく質の代謝を助け、神経伝達物質の合成に関与",
    assessment: "positive",
  },
  ビタミンB12: {
    role: "赤血球の形成と神経系の正常な機能を支える",
    assessment: "positive",
  },
  ビタミンC: {
    role: "免疫機能の維持・鉄の吸収促進・コラーゲン合成に必要",
    assessment: "positive",
  },
  ビタミンD: {
    role: "カルシウムの吸収を促進し、骨や歯の形成を助ける",
    assessment: "positive",
  },
  ビタミンE: {
    role: "抗酸化作用で細胞を保護し、免疫機能を支える",
    assessment: "positive",
  },
  ビタミンK: {
    role: "血液凝固と骨の健康維持に不可欠",
    assessment: "positive",
  },
  ナイアシン: {
    role: "エネルギー代謝を助け、皮膚や神経の健康を維持",
    assessment: "positive",
  },
  パントテン酸: {
    role: "エネルギー代謝・ホルモン合成に関わるCoAの構成成分",
    assessment: "positive",
  },
  ビオチン: {
    role: "脂肪酸合成やアミノ酸代謝を助ける補酵素",
    assessment: "positive",
  },
  葉酸: {
    role: "細胞分裂・DNA合成に必須で、成長期に特に重要",
    assessment: "positive",
  },
  "β-カロテン": {
    role: "体内でビタミンAに変換され、抗酸化作用も持つ",
    assessment: "positive",
  },

  // ミネラル
  亜鉛: {
    role: "免疫機能・味覚・細胞分裂に関与する必須ミネラル",
    assessment: "positive",
  },
  カリウム: {
    role: "体液バランスの維持・神経や筋肉の正常な機能を支える",
    assessment: "positive",
  },
  カルシウム: {
    role: "骨や歯の形成に不可欠なミネラル",
    assessment: "positive",
  },
  セレン: {
    role: "抗酸化酵素の構成成分で、細胞を酸化ストレスから守る",
    assessment: "positive",
  },
  鉄: {
    role: "ヘモグロビンの構成要素で、全身への酸素運搬に必須",
    assessment: "positive",
  },
  銅: {
    role: "鉄の代謝を助け、骨・血管の健康維持に関与",
    assessment: "positive",
  },
  マグネシウム: {
    role: "骨の形成・筋肉や神経の機能維持に必要",
    assessment: "positive",
  },
  マンガン: {
    role: "骨の発達・糖質や脂質の代謝に関わる微量ミネラル",
    assessment: "positive",
  },
  リン: {
    role: "骨や歯の形成・エネルギー代謝に関わる",
    assessment: "positive",
  },
  塩素: {
    role: "胃酸の成分で消化を助け、体液の浸透圧を調整",
    assessment: "neutral",
  },

  // 脂肪酸・脂質
  リノール酸: {
    role: "体内で合成できない必須脂肪酸で、成長と発達に重要",
    assessment: "positive",
  },
  "α-リノレン酸": {
    role: "DHAやEPAの前駆体となる必須脂肪酸",
    assessment: "positive",
  },
  ARA: {
    role: "脳の発達・免疫機能に関わるアラキドン酸",
    assessment: "positive",
  },
  DHA: {
    role: "脳・神経系・網膜の発達に極めて重要",
    assessment: "positive",
  },
  リン脂質: {
    role: "細胞膜の主要構成成分で、脳の発達を支える",
    assessment: "positive",
  },

  // その他
  カルニチン: {
    role: "脂肪酸をエネルギーに変換する際に必要な物質",
    assessment: "positive",
  },
  タウリン: {
    role: "脳・網膜の発達や胆汁酸の抱合に関与するアミノ酸",
    assessment: "positive",
  },
  ヌクレオチド: {
    role: "免疫機能の向上と腸の成長・修復を助ける",
    assessment: "positive",
  },
  イノシトール: {
    role: "細胞膜のシグナル伝達や脂質代謝に関与",
    assessment: "positive",
  },
  ルテイン: {
    role: "目の網膜を光酸化ストレスから保護するカロテノイド",
    assessment: "positive",
  },
  コリン: {
    role: "脳の発達・神経伝達物質アセチルコリンの前駆体",
    assessment: "positive",
  },
  シスチン: {
    role: "たんぱく質の構成成分で抗酸化作用を持つアミノ酸",
    assessment: "positive",
  },
  灰分: {
    role: "ミネラル類の総量を示す分析上の指標値",
    assessment: "neutral",
  },
  水分: {
    role: "粉ミルク中に含まれる水分量の指標",
    assessment: "neutral",
  },

  // 製品固有の成分
  ラクトフェリン消化物: {
    role: "感染防御・鉄の吸収促進に関わる母乳由来たんぱく質の分解物",
    assessment: "positive",
  },
  スフィンゴミエリン: {
    role: "脳の髄鞘（ミエリン）形成に重要なリン脂質",
    assessment: "positive",
  },
  ラクチュロース: {
    role: "腸内のビフィズス菌を増やすプレバイオティクス",
    assessment: "positive",
  },
  ラフィノース: {
    role: "腸内環境を整えるオリゴ糖の一種",
    assessment: "positive",
  },
  ガラクトオリゴ糖: {
    role: "母乳に含まれるオリゴ糖に近い腸内環境改善成分",
    assessment: "positive",
  },
  ラクトアドヘリン: {
    role: "ウイルスの感染を防ぐ母乳由来の防御たんぱく質",
    assessment: "positive",
  },
  "α-ラクトアルブミン": {
    role: "母乳の主要たんぱく質で必須アミノ酸バランスに優れる",
    assessment: "positive",
  },
  フラクトオリゴ糖: {
    role: "腸内のビフィズス菌を増やすプレバイオティクス",
    assessment: "positive",
  },
  "ビフィズス菌（殺菌）": {
    role: "腸内環境の改善を助ける善玉菌（殺菌体）",
    assessment: "positive",
  },
  ヨウ素: {
    role: "甲状腺ホルモンの合成に不可欠で、脳や体の発達を促進",
    assessment: "positive",
  },
  "β-ラクトグロブリン": {
    role: "ホエイの主要たんぱく質で、脂溶性ビタミンや鉄の運搬に関与",
    assessment: "positive",
  },
};
