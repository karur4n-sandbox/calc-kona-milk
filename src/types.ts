export type ProductType = "powder" | "cube" | "liquid";

export type NutrientValue = number | { min: number; max: number };

export type NutrientEntry = {
  value: NutrientValue;
  unit: string;
};

export type NutritionData = Record<string, NutrientEntry>;

export type PowderProduct = {
  brand: string;
  name: string;
  type: "powder";
  contentAmount: number;
  contentUnit: "g";
  price: number;
  preparationGrams: number;
  preparationMl: number;
  nutritionPer100g?: NutritionData;
};

export type CubeProduct = {
  brand: string;
  name: string;
  type: "cube";
  contentAmount: number;
  contentUnit: "pieces";
  price: number;
  cubePieceMl: number;
  nutritionPer100g?: NutritionData;
};

export type LiquidProduct = {
  brand: string;
  name: string;
  type: "liquid";
  contentAmount: number;
  contentUnit: "ml";
  price: number;
  nutritionPer100g?: NutritionData;
};

export type Product = PowderProduct | CubeProduct | LiquidProduct;

export type ProductWithCost = {
  product: Product;
  totalMl: number;
  costPerMl: number;
};

export type SortKey =
  | "brand"
  | "name"
  | "type"
  | "contentAmount"
  | "price"
  | "amountPerFeeding"
  | "costPerFeeding"
  | "consumptionPerDay"
  | "costPerDay";

export type SortDirection = "asc" | "desc";
