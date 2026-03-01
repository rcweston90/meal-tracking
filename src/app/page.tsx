import RestaurantCard from "@/components/RestaurantCard";
import { restaurants } from "@/data/restaurants";

export default function Home() {
  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold text-zinc-900">Bowl Builder</h1>
      <p className="mb-6 text-sm text-zinc-500">
        Pick a restaurant to build your bowl and track macros.
      </p>
      <div className="grid gap-3">
        {restaurants.map((r) => (
          <RestaurantCard key={r.slug} restaurant={r} />
        ))}
      </div>
    </div>
  );
}
