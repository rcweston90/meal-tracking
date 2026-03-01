"use client";

import { BowlSelections, Macros, RestaurantConfig } from "@/data/types";
import MacroLabel from "./MacroLabel";

interface SummaryViewProps {
  config: RestaurantConfig;
  selections: BowlSelections;
  totalMacros: Macros;
  onStartOver: () => void;
}

export default function SummaryView({
  config,
  selections,
  totalMacros,
  onStartOver,
}: SummaryViewProps) {
  return (
    <div>
      <h2 className="mb-4 text-xl font-bold text-zinc-900">Your Bowl</h2>
      <div className="space-y-4">
        {config.steps.map((step) => {
          const selectedIds = selections[step.id] ?? [];
          const selectedItems = step.items.filter((item) =>
            selectedIds.includes(item.id)
          );

          if (selectedItems.length === 0) return null;

          return (
            <div key={step.id}>
              <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wide">
                {step.title}
              </h3>
              <ul className="mt-1 space-y-1">
                {selectedItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between"
                  >
                    <span className="text-zinc-900">{item.name}</span>
                    <MacroLabel macros={item.macros} compact />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-6 border-t border-zinc-200 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-zinc-900">Total</span>
          <MacroLabel macros={totalMacros} />
        </div>
      </div>

      <button
        onClick={onStartOver}
        className="mt-6 w-full rounded-lg bg-zinc-900 px-4 py-3 font-medium text-white transition-colors hover:bg-zinc-700"
      >
        Start Over
      </button>
    </div>
  );
}
