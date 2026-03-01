"use client";

import { MenuStep } from "@/data/types";
import MacroLabel from "./MacroLabel";

interface StepSelectorProps {
  step: MenuStep;
  selectedIds: string[];
  onSelectionChange: (selectedIds: string[]) => void;
}

export default function StepSelector({
  step,
  selectedIds,
  onSelectionChange,
}: StepSelectorProps) {
  function handleToggle(itemId: string) {
    if (step.selectionMode === "single") {
      onSelectionChange(
        selectedIds.includes(itemId) ? [] : [itemId]
      );
    } else {
      onSelectionChange(
        selectedIds.includes(itemId)
          ? selectedIds.filter((id) => id !== itemId)
          : [...selectedIds, itemId]
      );
    }
  }

  return (
    <div>
      <h2 className="mb-1 text-xl font-bold text-zinc-900">{step.title}</h2>
      {step.description && (
        <p className="mb-4 text-sm text-zinc-500">{step.description}</p>
      )}
      <div className="grid gap-2">
        {step.items.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => handleToggle(item.id)}
              className={`flex items-center justify-between rounded-lg border-2 px-4 py-3 text-left transition-colors ${
                isSelected
                  ? "border-blue-500 bg-blue-50"
                  : "border-zinc-200 bg-white hover:border-zinc-300"
              }`}
            >
              <span
                className={`font-medium ${
                  isSelected ? "text-blue-900" : "text-zinc-900"
                }`}
              >
                {item.name}
              </span>
              <MacroLabel macros={item.macros} compact />
            </button>
          );
        })}
      </div>
    </div>
  );
}
