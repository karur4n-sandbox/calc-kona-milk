import { useState, useMemo } from "react";
import type { ProductWithCost, SortKey, SortDirection } from "../types";
import { SortableHeader } from "./SortableHeader";

type Props = {
  items: ProductWithCost[];
  feedingMl: number;
  feedingsPerDay: number;
};

const TYPE_LABELS: Record<string, string> = {
  powder: "粉",
  cube: "キューブ",
  liquid: "液体",
};

const UNIT_LABELS: Record<string, string> = {
  g: "g",
  ml: "ml",
  pieces: "個",
};

function formatContentAmount(item: ProductWithCost): string {
  return `${item.product.contentAmount}${UNIT_LABELS[item.product.contentUnit]}`;
}

function formatAmountPerFeeding(item: ProductWithCost, feedingMl: number): string {
  const amount = item.product.contentAmount / item.totalMl * feedingMl;
  return `${amount.toFixed(1)}${UNIT_LABELS[item.product.contentUnit]}`;
}

function formatConsumptionPerDay(item: ProductWithCost, feedingMl: number, feedingsPerDay: number): string {
  const amount = item.product.contentAmount / item.totalMl * feedingMl * feedingsPerDay;
  return `${amount.toFixed(1)}${UNIT_LABELS[item.product.contentUnit]}`;
}

export function ComparisonTable({ items, feedingMl, feedingsPerDay }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("costPerFeeding");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const sorted = useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => {
      let aVal: string | number;
      let bVal: string | number;

      switch (sortKey) {
        case "brand":
          aVal = a.product.brand;
          bVal = b.product.brand;
          break;
        case "name":
          aVal = a.product.name;
          bVal = b.product.name;
          break;
        case "type":
          aVal = a.product.type;
          bVal = b.product.type;
          break;
        case "contentAmount":
          aVal = a.product.contentAmount;
          bVal = b.product.contentAmount;
          break;
        case "price":
          aVal = a.product.price;
          bVal = b.product.price;
          break;
        case "amountPerFeeding":
          aVal = a.product.contentAmount / a.totalMl;
          bVal = b.product.contentAmount / b.totalMl;
          break;
        case "consumptionPerDay":
          aVal = a.product.contentAmount / a.totalMl;
          bVal = b.product.contentAmount / b.totalMl;
          break;
        case "costPerFeeding":
          aVal = a.costPerMl;
          bVal = b.costPerMl;
          break;
        case "costPerDay":
          aVal = a.costPerMl;
          bVal = b.costPerMl;
          break;
      }

      if (typeof aVal === "string" && typeof bVal === "string") {
        const cmp = aVal.localeCompare(bVal, "ja");
        return sortDirection === "asc" ? cmp : -cmp;
      }
      const diff = (aVal as number) - (bVal as number);
      return sortDirection === "asc" ? diff : -diff;
    });
    return copy;
  }, [items, sortKey, sortDirection]);

  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">商品データがありません</p>
        <p className="text-sm mt-2">
          data.json に商品を追加してください
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <SortableHeader label="ブランド" sortKey="brand" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
            <SortableHeader label="商品名" sortKey="name" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
            <SortableHeader label="形態" sortKey="type" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
            <SortableHeader label="内容量" sortKey="contentAmount" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
            <SortableHeader label="価格（円）" sortKey="price" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
            <SortableHeader label="1回の使用量" sortKey="amountPerFeeding" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
            <SortableHeader label="1日の消費量" sortKey="consumptionPerDay" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
            <SortableHeader label="1回あたり（円）" sortKey="costPerFeeding" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
            <SortableHeader label="1日あたり（円）" sortKey="costPerDay" currentSortKey={sortKey} currentDirection={sortDirection} onSort={handleSort} />
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {sorted.map((item, i) => (
            <tr
              key={`${item.product.brand}-${item.product.name}`}
              className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
            >
              <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                {item.product.brand}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {item.product.name}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">
                <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
                  {TYPE_LABELS[item.product.type]}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-900 text-right">
                {formatContentAmount(item)}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900 text-right">
                {item.product.price.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900 text-right">
                {formatAmountPerFeeding(item, feedingMl)}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900 text-right">
                {formatConsumptionPerDay(item, feedingMl, feedingsPerDay)}
              </td>
              <td className="px-4 py-3 text-sm font-bold text-indigo-700 text-right">
                {(item.costPerMl * feedingMl).toFixed(2)}
              </td>
              <td className="px-4 py-3 text-sm font-bold text-indigo-700 text-right">
                {(item.costPerMl * feedingMl * feedingsPerDay).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
