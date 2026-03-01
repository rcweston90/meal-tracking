import Link from "next/link";
import { RestaurantConfig } from "@/data/types";

interface RestaurantCardProps {
  restaurant: RestaurantConfig;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link
      href={`/bowl?restaurant=${restaurant.slug}`}
      className="block rounded-xl border-2 border-zinc-200 bg-white px-6 py-5 transition-colors hover:border-zinc-400"
    >
      <h2 className="text-lg font-bold text-zinc-900">{restaurant.name}</h2>
      {restaurant.description && (
        <p className="mt-1 text-sm text-zinc-500">{restaurant.description}</p>
      )}
      <span className="mt-3 inline-block text-sm font-medium text-blue-600">
        Build a bowl &rarr;
      </span>
    </Link>
  );
}
