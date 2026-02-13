import type { SortKey, SortDirection } from "../types";

type Props = {
  label: string;
  sortKey: SortKey;
  currentSortKey: SortKey;
  currentDirection: SortDirection;
  onSort: (key: SortKey) => void;
};

export function SortableHeader({
  label,
  sortKey,
  currentSortKey,
  currentDirection,
  onSort,
}: Props) {
  const isActive = currentSortKey === sortKey;
  const indicator = isActive ? (currentDirection === "asc" ? " ▲" : " ▼") : "";

  return (
    <th
      className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer select-none hover:bg-gray-100 transition-colors"
      onClick={() => onSort(sortKey)}
    >
      {label}
      <span className="text-indigo-500">{indicator}</span>
    </th>
  );
}
