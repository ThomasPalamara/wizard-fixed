"use client"

import { useWizard } from "./wizard-provider"
import { ProgressBar } from "./progress-bar"
import { EmailStep } from "./steps/email-step"
import { WelcomeStep } from "./steps/welcome-step"
import { OrganizationStep } from "./steps/organization-step"
import { WebsiteStep } from "./steps/website-step"
import { ScrapeStep } from "./steps/scrape-step"
import { ReviewStep } from "./steps/review-step"
import { UploadStep } from "./steps/upload-step"
import { VoiceStep } from "./steps/voice-step"
import { GeneratingStep } from "./steps/generating-step"
import { OutputsStep } from "./steps/outputs-step"
import { Logo } from "./logo"
import { IntroStep } from "./steps/intro-step"

const stepComponents = {
  1: IntroStep,
  2: EmailStep,
  3: WelcomeStep,
  4: OrganizationStep,
  5: WebsiteStep,
  6: ScrapeStep,
  7: ReviewStep,
  8: UploadStep,
  9: VoiceStep,
  10: GeneratingStep,
  11: OutputsStep,
}

export function WizardFlow() {
  const { state, clearProgress } = useWizard()
  const StepComponent = stepComponents[state.currentStep as keyof typeof stepComponents]

  const getPhaseInfo = (step: number) => {
    if (step <= 3) return { phase: 1, phaseTitle: "Share Info" }
    if (step <= 6) return { phase: 2, phaseTitle: "AI Analysis" }
    if (step <= 9) return { phase: 3, phaseTitle: "Add Context" }
    return { phase: 4, phaseTitle: "Get Results" }
  }

  const currentPhase = getPhaseInfo(state.currentStep)

  const handleLogoClick = () => {
    clearProgress()
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-purple-50/30 via-white to-purple-50/20">
      {/* Left Sidebar with Progress Bar */}
      {state.currentStep < 12 && <ProgressBar currentStep={state.currentStep} totalSteps={state.totalSteps} />}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        {state.currentStep < 12 && (
          <div className="bg-white/80 backdrop-blur-sm border-b border-purple-100 shadow-sm">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <Logo onClick={handleLogoClick} />
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 font-medium">
                    Phase {currentPhase.phase} of 4: {currentPhase.phaseTitle}
                  </span>
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300 ease-out"
                      style={{
                        width: `${(currentPhase.phase / 4) * 100}%`,
                        background: "linear-gradient(to right, #2e0eb2, #14006b)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step Content */}
        <div className="flex-1 flex items-center justify-center p-6" style={{ backgroundColor: "#f3f4fc" }}>
          <div className="w-full max-w-4xl page-enter">{StepComponent && <StepComponent />}</div>
        </div>
      </div>
    </div>
  )
}
