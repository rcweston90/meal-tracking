"use client";

import { useCallback, useMemo, useState } from "react";
import { BowlSelections, RestaurantConfig } from "@/data/types";
import { calculateTotalMacros } from "@/lib/macros";
import StepSelector from "./StepSelector";
import MacroBar from "./MacroBar";
import SummaryView from "./SummaryView";

interface BowlWizardProps {
  config: RestaurantConfig;
}

export default function BowlWizard({ config }: BowlWizardProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selections, setSelections] = useState<BowlSelections>({});

  const totalMacros = useMemo(
    () => calculateTotalMacros(config, selections),
    [config, selections]
  );

  const isOnSummary = currentStepIndex >= config.steps.length;
  const currentStep = isOnSummary ? null : config.steps[currentStepIndex];

  const handleSelectionChange = useCallback(
    (selectedIds: string[]) => {
      if (!currentStep) return;
      setSelections((prev) => ({
        ...prev,
        [currentStep.id]: selectedIds,
      }));
    },
    [currentStep]
  );

  function handleNext() {
    setCurrentStepIndex((i) => i + 1);
  }

  function handleBack() {
    setCurrentStepIndex((i) => Math.max(0, i - 1));
  }

  function handleStartOver() {
    setCurrentStepIndex(0);
    setSelections({});
  }

  return (
    <div className="pb-24">
      {/* Progress indicator */}
      <div className="mb-6 flex gap-1">
        {config.steps.map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full ${
              i <= currentStepIndex ? "bg-blue-500" : "bg-zinc-200"
            }`}
          />
        ))}
      </div>

      {isOnSummary ? (
        <SummaryView
          config={config}
          selections={selections}
          totalMacros={totalMacros}
          onStartOver={handleStartOver}
        />
      ) : (
        <>
          <StepSelector
            step={currentStep!}
            selectedIds={selections[currentStep!.id] ?? []}
            onSelectionChange={handleSelectionChange}
          />

          {/* Navigation */}
          <div className="mt-6 flex gap-3">
            {currentStepIndex > 0 && (
              <button
                onClick={handleBack}
                className="flex-1 rounded-lg border border-zinc-300 px-4 py-3 font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="flex-1 rounded-lg bg-zinc-900 px-4 py-3 font-medium text-white transition-colors hover:bg-zinc-700"
            >
              {(selections[currentStep!.id] ?? []).length === 0
                ? "Skip"
                : "Next"}
            </button>
          </div>
        </>
      )}

      <MacroBar macros={totalMacros} />
    </div>
  );
}
