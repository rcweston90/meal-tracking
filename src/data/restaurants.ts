import { RestaurantConfig } from "./types";
import { chipotle } from "./chipotle";
import { naya } from "./naya";

export const restaurants: RestaurantConfig[] = [chipotle, naya];

export function getRestaurant(slug: string): RestaurantConfig | undefined {
  return restaurants.find((r) => r.slug === slug);
}
