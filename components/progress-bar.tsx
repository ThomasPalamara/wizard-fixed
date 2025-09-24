interface ProgressBarProps {
  currentStep: number
  totalSteps: number
}

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const getPhaseInfo = (step: number) => {
    if (step <= 3) return { phase: 1, phaseTitle: "Share Info", phaseSteps: "Steps 1-3" }
    if (step <= 6) return { phase: 2, phaseTitle: "AI Analysis", phaseSteps: "Steps 4-6" }
    if (step <= 9) return { phase: 3, phaseTitle: "Add Context", phaseSteps: "Steps 7-9" }
    return { phase: 4, phaseTitle: "Get Results", phaseSteps: "Steps 10-11" }
  }

  const currentPhase = getPhaseInfo(currentStep)
  const progress = (currentPhase.phase / 4) * 100

  const stepLabels = [
    "Introduction",
    "Enter your email",
    "Organization Identification",
    "Confirm your Organization",
    "Website Detection",
    "Website Analysis",
    "Review & Refine",
    "Document Upload",
    "Brand Voice",
    "AI Generation",
    "Final Outputs",
  ]

  const phases = [
    {
      title: "Share Info",
      steps: stepLabels.slice(0, 3),
      stepNumbers: [1, 2, 3],
      isActive: currentStep <= 3,
      isCompleted: currentStep > 3,
    },
    {
      title: "AI Analysis",
      steps: stepLabels.slice(3, 6),
      stepNumbers: [4, 5, 6],
      isActive: currentStep >= 4 && currentStep <= 6,
      isCompleted: currentStep > 6,
    },
    {
      title: "Add Context",
      steps: stepLabels.slice(6, 9),
      stepNumbers: [7, 8, 9],
      isActive: currentStep >= 7 && currentStep <= 9,
      isCompleted: currentStep > 9,
    },
    {
      title: "Get Results",
      steps: stepLabels.slice(9, 11),
      stepNumbers: [10, 11],
      isActive: currentStep >= 10,
      isCompleted: false,
    },
  ]

  return (
    <div className="w-64 h-full bg-white border-r border-purple-100 p-6 flex flex-col">
      {/* Current Phase Info */}
      <div className="mb-6 pb-4 border-b border-purple-100">
        <h3 className="font-semibold text-foreground mb-1">{stepLabels[currentStep - 1]}</h3>
        <div className="text-xs text-gray-500 mb-2">
          Phase {currentPhase.phase}: {currentPhase.phaseTitle}
        </div>
        {currentStep < totalSteps && (
          <div className="flex items-center space-x-2 text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded-full w-fit">
            <span>🔮</span>
            <span className="font-medium" style={{ color: "#9a1cb6" }}>
              Next: {stepLabels[currentStep]}
            </span>
          </div>
        )}
      </div>

      {/* Phase-based Progress */}
      <div className="flex-1 flex flex-col space-y-6">
        {phases.map((phase, phaseIndex) => (
          <div key={phase.title} className="space-y-3">
            {/* Phase Header */}
            <div className="flex items-center space-x-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 flex-shrink-0 ${
                  phase.isCompleted
                    ? "text-white shadow-sm"
                    : phase.isActive
                      ? "text-white shadow-sm"
                      : "text-muted-foreground border border-gray-300"
                }`}
                style={{
                  backgroundColor: phase.isCompleted || phase.isActive ? "#ac3ac2" : "transparent",
                }}
              >
                {phase.isCompleted ? "✓" : phaseIndex + 1}
              </div>
              <div>
                <span
                  className={`text-sm font-semibold transition-all duration-300 ${
                    phase.isCompleted || phase.isActive ? "font-bold" : "text-muted-foreground"
                  }`}
                  style={{ color: phase.isCompleted || phase.isActive ? "#ac3ac2" : undefined }}
                >
                  {phase.title}
                </span>
              </div>
            </div>

            {/* Sub-steps (only show for active phase) */}
            {phase.isActive && (
              <div className="ml-11 space-y-2">
                {phase.steps.map((stepLabel, stepIndex) => {
                  const stepNumber = phase.stepNumbers[stepIndex]
                  const isCurrentStep = stepNumber === currentStep
                  const isCompletedStep = stepNumber < currentStep

                  return (
                    <div key={stepLabel} className="flex items-center space-x-2">
                      <div
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-xs transition-all duration-300 ${
                          isCompletedStep
                            ? "text-white"
                            : isCurrentStep
                              ? "bg-purple-500 text-white"
                              : "border border-gray-300 text-gray-400"
                        }`}
                        style={{
                          backgroundColor: isCompletedStep ? "#177dd4" : undefined,
                        }}
                      >
                        {isCompletedStep ? "✓" : isCurrentStep ? "●" : "○"}
                      </div>
                      <span
                        className={`text-xs transition-all duration-300 ${
                          isCurrentStep ? "font-semibold text-purple-600" : isCompletedStep ? "" : "text-gray-500"
                        }`}
                        style={{
                          color: isCompletedStep ? "#177dd4" : undefined,
                        }}
                      >
                        {stepLabel}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
