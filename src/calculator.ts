import type { Product, ProductWithCost } from "./types";

export function calculateTotalMl(product: Product): number {
  switch (product.type) {
    case "powder":
      return (product.contentAmount / product.preparationGrams) * product.preparationMl;
    case "cube":
      return product.contentAmount * product.cubePieceMl;
    case "liquid":
      return product.contentAmount;
  }
}

export function calculateCost(product: Product): ProductWithCost {
  const totalMl = calculateTotalMl(product);
  const costPerMl = product.price / totalMl;
  return { product, totalMl, costPerMl };
}

export function calculateAll(products: Product[]): ProductWithCost[] {
  return products.map(calculateCost);
}
