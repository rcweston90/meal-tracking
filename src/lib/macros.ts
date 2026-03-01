import { BowlSelections, Macros, RestaurantConfig } from "@/data/types";

export const emptyMacros: Macros = {
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
};

export function addMacros(a: Macros, b: Macros): Macros {
  return {
    calories: a.calories + b.calories,
    protein: a.protein + b.protein,
    carbs: a.carbs + b.carbs,
    fat: a.fat + b.fat,
  };
}

export function calculateTotalMacros(
  config: RestaurantConfig,
  selections: BowlSelections
): Macros {
  let total = { ...emptyMacros };

  for (const step of config.steps) {
    const selectedIds = selections[step.id] ?? [];
    for (const item of step.items) {
      if (selectedIds.includes(item.id)) {
        total = addMacros(total, item.macros);
      }
    }
  }

  return total;
}
