"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import { useWizard } from "../wizard-provider"

interface BackButtonProps {
  disabled?: boolean
  className?: string
}

export function BackButton({ disabled = false, className = "" }: BackButtonProps) {
  const { state, dispatch } = useWizard()

  const handleBack = () => {
    if (state.currentStep > 1) {
      dispatch({ type: "SET_STEP", payload: state.currentStep - 1 })
    }
  }

  // Don't show back button on first step
  if (state.currentStep <= 1) {
    return null
  }

  return (
    <Button
      variant="ghost"
      onClick={handleBack}
      disabled={disabled}
      className={`flex items-center gap-1 text-xs text-muted-foreground hover:bg-white hover:text-gray-900 transition-colors duration-200 px-2 py-1 h-auto ${className}`}
    >
      <ChevronLeft className="h-3 w-3" />
      Back
    </Button>
  )
}
