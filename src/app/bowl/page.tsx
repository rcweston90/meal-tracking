import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getRestaurant } from "@/data/restaurants";
import BowlWizard from "@/components/BowlWizard";

function BowlContent({
  searchParams,
}: {
  searchParams: { restaurant?: string };
}) {
  const slug = searchParams.restaurant;
  if (!slug) redirect("/");

  const config = getRestaurant(slug);
  if (!config) redirect("/");

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <Link
        href="/"
        className="mb-4 inline-block text-sm text-zinc-500 hover:text-zinc-700"
      >
        &larr; Back to restaurants
      </Link>
      <h1 className="mb-6 text-2xl font-bold text-zinc-900">{config.name}</h1>
      <BowlWizard config={config} />
    </div>
  );
}

export default async function BowlPage(props: {
  searchParams: Promise<{ restaurant?: string }>;
}) {
  const searchParams = await props.searchParams;

  return (
    <Suspense>
      <BowlContent searchParams={searchParams} />
    </Suspense>
  );
}
