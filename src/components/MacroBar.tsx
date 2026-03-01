"use client";

import { Macros } from "@/data/types";

interface MacroBarProps {
  macros: Macros;
}

export default function MacroBar({ macros }: MacroBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 border-t border-zinc-200 bg-white px-4 py-3">
      <div className="mx-auto flex max-w-lg items-center justify-between text-sm">
        <div className="text-center">
          <div className="text-lg font-bold text-zinc-900">
            {macros.calories}
          </div>
          <div className="text-xs text-zinc-500">Calories</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-blue-600">
            {macros.protein}g
          </div>
          <div className="text-xs text-zinc-500">Protein</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-amber-600">
            {macros.carbs}g
          </div>
          <div className="text-xs text-zinc-500">Carbs</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-red-600">
            {macros.fat}g
          </div>
          <div className="text-xs text-zinc-500">Fat</div>
        </div>
      </div>
    </div>
  );
}
