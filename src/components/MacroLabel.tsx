import { Macros } from "@/data/types";

interface MacroLabelProps {
  macros: Macros;
  compact?: boolean;
}

export default function MacroLabel({ macros, compact }: MacroLabelProps) {
  if (compact) {
    return (
      <span className="text-sm text-zinc-500">
        {macros.calories} cal
        {macros.protein > 0 && ` · ${macros.protein}p`}
      </span>
    );
  }

  return (
    <span className="text-sm text-zinc-500">
      {macros.calories} cal · {macros.protein}p · {macros.carbs}c ·{" "}
      {macros.fat}f
    </span>
  );
}
