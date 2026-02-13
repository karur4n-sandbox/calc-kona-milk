import { useState, useMemo } from "react";
import type { Product } from "./types";
import { calculateAll } from "./calculator";
import { ComparisonTable } from "./components/ComparisonTable";
import { NutritionChart } from "./components/NutritionChart";
import data from "../data.json";

export function App() {
  const [feedingMl, setFeedingMl] = useState(80);
  const [feedingsPerDay, setFeedingsPerDay] = useState(8);
  const items = useMemo(
    () => calculateAll(data.products as Product[]),
    [],
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          粉ミルク コスト比較シミュレーター
        </h1>
        <div className="flex items-center gap-2 mb-6">
          <label htmlFor="feedingMl" className="text-gray-700 text-sm font-medium">1回の授乳量</label>
          <input
            id="feedingMl"
            type="number"
            min={1}
            value={feedingMl}
            onChange={(e) => setFeedingMl(Number(e.target.value))}
            className="w-20 px-2 py-1 border border-gray-300 rounded text-right text-sm"
          />
          <span className="text-gray-500 text-sm">ml</span>
          <span className="ml-4" />
          <label htmlFor="feedingsPerDay" className="text-gray-700 text-sm font-medium">1日の回数目安</label>
          <input
            id="feedingsPerDay"
            type="number"
            min={1}
            value={feedingsPerDay}
            onChange={(e) => setFeedingsPerDay(Number(e.target.value))}
            className="w-20 px-2 py-1 border border-gray-300 rounded text-right text-sm"
          />
          <span className="text-gray-500 text-sm">回</span>
        </div>
        <ComparisonTable items={items} feedingMl={feedingMl} feedingsPerDay={feedingsPerDay} />
        <NutritionChart products={data.products as Product[]} />
      </div>
    </div>
  );
}
