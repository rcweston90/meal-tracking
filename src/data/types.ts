export interface Macros {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MenuItem {
  id: string;
  name: string;
  macros: Macros;
}

export interface MenuStep {
  id: string;
  title: string;
  description?: string;
  items: MenuItem[];
  selectionMode: "single" | "multiple";
}

export interface RestaurantConfig {
  slug: string;
  name: string;
  description?: string;
  steps: MenuStep[];
}

export type BowlSelections = Record<string, string[]>;
