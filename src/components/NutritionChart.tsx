import { useMemo } from "react";
import { Bar, BarChart, Cell, XAxis, YAxis } from "recharts";
import { CircleCheck, TriangleAlert, Info } from "lucide-react";
import type { Product, NutrientValue } from "../types";
import {
  NUTRIENT_DESCRIPTIONS,
  type NutrientAssessment,
} from "../nutrientDescriptions";
import {
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function NutrientBadge({ assessment }: { assessment: NutrientAssessment }) {
  switch (assessment) {
    case "positive":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700 whitespace-nowrap">
          <CircleCheck className="h-3 w-3" />
          良い
        </span>
      );
    case "negative":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700 whitespace-nowrap">
          <TriangleAlert className="h-3 w-3" />
          少ない方が良い
        </span>
      );
    case "neutral":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 whitespace-nowrap">
          <Info className="h-3 w-3" />
          良し悪しなし
        </span>
      );
  }
}

const CATEGORY_DEFINITIONS: { name: string; keys: string[] }[] = [
  {
    name: "基本",
    keys: [
      "エネルギー",
      "たんぱく質",
      "脂質",
      "炭水化物",
      "食塩相当量",
      "コレステロール",
    ],
  },
  {
    name: "ビタミン",
    keys: [
      "ビタミンA",
      "ビタミンB1",
      "ビタミンB2",
      "ビタミンB6",
      "ビタミンB12",
      "ビタミンC",
      "ビタミンD",
      "ビタミンE",
      "ビタミンK",
      "ナイアシン",
      "パントテン酸",
      "ビオチン",
      "葉酸",
      "β-カロテン",
    ],
  },
  {
    name: "ミネラル",
    keys: [
      "亜鉛",
      "カリウム",
      "カルシウム",
      "セレン",
      "鉄",
      "銅",
      "マグネシウム",
      "マンガン",
      "リン",
      "塩素",
    ],
  },
  {
    name: "脂肪酸・脂質",
    keys: [
      "リノール酸",
      "α-リノレン酸",
      "ARA",
      "DHA",
      "リン脂質",
      "コレステロール",
    ],
  },
  {
    name: "その他",
    keys: [
      "カルニチン",
      "タウリン",
      "ヌクレオチド",
      "イノシトール",
      "ルテイン",
      "コリン",
      "シスチン",
      "灰分",
      "水分",
    ],
  },
];

const PRODUCT_COLORS = [
  "oklch(0.646 0.222 41.116)",
  "oklch(0.6 0.118 184.704)",
  "oklch(0.398 0.07 227.392)",
  "oklch(0.828 0.189 84.429)",
  "oklch(0.769 0.188 70.08)",
];

function getNumericValue(v: NutrientValue): number {
  return typeof v === "number" ? v : (v.min + v.max) / 2;
}

function formatValue(v: NutrientValue, unit: string): string {
  if (typeof v === "number") {
    return `${v} ${unit}`;
  }
  return `${v.min}〜${v.max} ${unit}`;
}

type UniqueProduct = {
  label: string;
  color: string;
  nutritionPer100g: NonNullable<Product["nutritionPer100g"]>;
};

type Props = {
  products: Product[];
};

type NutrientBlock = {
  nutrientName: string;
  unit: string;
  data: {
    product: string;
    value: number;
    display: string;
    fill: string;
  }[];
};

type CategoryGroup = {
  name: string;
  blocks: NutrientBlock[];
};

export function NutritionChart({ products }: Props) {
  const uniqueProducts = useMemo(() => {
    const seen = new Map<string, UniqueProduct>();
    let colorIdx = 0;
    for (const p of products) {
      if (!p.nutritionPer100g) continue;
      const key = JSON.stringify(p.nutritionPer100g);
      if (!seen.has(key)) {
        seen.set(key, {
          label: p.name,
          color: PRODUCT_COLORS[colorIdx % PRODUCT_COLORS.length]!,
          nutritionPer100g: p.nutritionPer100g,
        });
        colorIdx++;
      }
    }
    return [...seen.values()];
  }, [products]);

  const chartConfig = useMemo(() => {
    const config: ChartConfig = {};
    for (const p of uniqueProducts) {
      config[p.label] = {
        label: p.label,
        color: p.color,
      };
    }
    config["value"] = { label: "値" };
    return config;
  }, [uniqueProducts]);

  const categories = useMemo(() => {
    const allKeys = new Set<string>();
    for (const p of uniqueProducts) {
      for (const key of Object.keys(p.nutritionPer100g)) {
        allKeys.add(key);
      }
    }

    const categorizedKeys = new Set<string>();
    for (const cat of CATEGORY_DEFINITIONS) {
      for (const k of cat.keys) {
        categorizedKeys.add(k);
      }
    }

    const uncategorizedKeys = [...allKeys].filter(
      (k) => !categorizedKeys.has(k),
    );

    const result: CategoryGroup[] = [];

    for (const catDef of CATEGORY_DEFINITIONS) {
      const keysInData =
        catDef.name === "その他"
          ? [...catDef.keys.filter((k) => allKeys.has(k)), ...uncategorizedKeys]
          : catDef.keys.filter((k) => allKeys.has(k));

      if (keysInData.length === 0) continue;

      const blocks: NutrientBlock[] = keysInData.map((nutrientKey) => {
        const firstEntry = uniqueProducts.find(
          (p) => p.nutritionPer100g[nutrientKey],
        )?.nutritionPer100g[nutrientKey];
        const unit = firstEntry?.unit ?? "";

        const data = uniqueProducts
          .filter((p) => p.nutritionPer100g[nutrientKey])
          .map((p) => {
            const entry = p.nutritionPer100g[nutrientKey]!;
            return {
              product: p.label,
              value: getNumericValue(entry.value),
              display: formatValue(entry.value, entry.unit),
              fill: p.color,
            };
          });

        return { nutrientName: nutrientKey, unit, data };
      });

      result.push({ name: catDef.name, blocks });
    }

    return result;
  }, [uniqueProducts]);

  if (uniqueProducts.length === 0) return null;

  const barHeight = uniqueProducts.length * 40;

  return (
    <div className="mt-8 space-y-6">
      <h2 className="text-xl font-bold text-gray-800">
        栄養成分比較（100gあたり）
      </h2>
      <Accordion type="multiple" defaultValue={categories.map((c) => c.name)}>
        {categories.map((category) => (
          <AccordionItem key={category.name} value={category.name}>
            <AccordionTrigger className="text-lg font-semibold text-gray-700">
              {category.name}
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid gap-3">
                {category.blocks.map((block) => {
                  const description = NUTRIENT_DESCRIPTIONS[block.nutrientName];
                  return (
                  <div
                    key={block.nutrientName}
                    className="rounded-lg border bg-card p-3"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <div className="text-sm font-medium text-gray-600">
                          {block.nutrientName}（{block.unit}）
                        </div>
                        {description && (
                          <div className="text-xs text-muted-foreground mt-0.5">
                            {description.role}
                          </div>
                        )}
                      </div>
                      {description && <NutrientBadge assessment={description.assessment} />}
                    </div>
                    <ChartContainer
                      config={chartConfig}
                      className="aspect-auto"
                      style={{ height: `${Math.max(barHeight, 60)}px` }}
                    >
                      <BarChart
                        layout="vertical"
                        data={block.data}
                        margin={{ left: 10, right: 60 }}
                      >
                        <XAxis type="number" hide />
                        <YAxis
                          dataKey="product"
                          type="category"
                          width={130}
                          tick={{ fontSize: 12 }}
                        />
                        <ChartTooltip
                          content={({ active, payload }) => {
                            if (!active || !payload?.length) return null;
                            const entry = payload[0]!;
                            const d = entry.payload as (typeof block.data)[number];
                            return (
                              <div className="border-border/50 bg-background rounded-lg border px-3 py-2 text-xs shadow-xl">
                                <div className="flex items-center gap-2">
                                  <div
                                    className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                                    style={{ backgroundColor: d.fill }}
                                  />
                                  <span className="text-muted-foreground">
                                    {d.product}
                                  </span>
                                  <span className="text-foreground ml-auto font-mono font-medium">
                                    {d.display}
                                  </span>
                                </div>
                              </div>
                            );
                          }}
                        />
                        <Bar dataKey="value" radius={4} barSize={20} label={renderBarLabel}>
                          {block.data.map((d) => (
                            <Cell key={d.product} fill={d.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ChartContainer>
                  </div>
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

function renderBarLabel(props: {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  value?: number;
  index?: number;
}) {
  const { x = 0, y = 0, width = 0, height = 0, value } = props;
  return (
    <text
      x={x + width + 4}
      y={y + height / 2}
      dominantBaseline="central"
      fontSize={11}
      fill="#666"
    >
      {value}
    </text>
  );
}
