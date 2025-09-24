"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StepGuidance } from "@/components/ui/step-guidance"
import { CheckCircle, AlertCircle } from "lucide-react"
import { useWizard } from "../wizard-provider"
import { BackButton } from "@/components/ui/back-button"

export function OrganizationStep() {
  const { state, dispatch } = useWizard()
  const [orgName, setOrgName] = useState(state.organization.name)
  const [isManualInput, setIsManualInput] = useState(!state.organization.isInferred)

  const handleContinue = () => {
    dispatch({
      type: "SET_ORGANIZATION",
      payload: {
        name: orgName,
        isInferred: false,
      },
    })
    dispatch({ type: "SET_STEP", payload: 5 })
  }

  const handleUseInferred = () => {
    dispatch({ type: "SET_STEP", payload: 5 })
  }

  return (
    <div className="flex gap-6 w-full max-w-5xl mx-auto">
      {/* Left Guidance Sidebar */}
      <div className="w-80 flex-shrink-0">
        <StepGuidance
          title="Confirm your Organization"
          description="Confirming your organization name helps us personalize all generated content and ensures accuracy across all materials."
          timeEstimate="30 seconds"
          tips={[
            "Use your official organization name as it appears on your website",
            "This will be used throughout all generated content and documents",
          ]}
          nextStepPreview="We'll find and analyze your website"
        />
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="space-y-4">
          <div className="flex justify-start">
            <BackButton />
          </div>

          <Card className="card-hover shadow-lg border-purple-100">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-foreground">
                Confirm your Organization
              </CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Let's identify your organization to personalize your content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {state.organization.isInferred && !isManualInput ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 success-glow rounded-xl accent-border">
                    <CheckCircle className="h-6 w-6" style={{ color: "#1491dc" }} />
                    <div>
                      <p className="font-semibold text-blue-800">Organization detected! 🎉</p>
                      <p className="text-sm text-blue-700">
                        We found: <span className="font-semibold text-primary">{state.organization.name}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-3">
                    <Button onClick={handleUseInferred} className="btn-gradient h-12 font-semibold">
                      Use "{state.organization.name}"
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsManualInput(true)}
                      className="h-12 border-purple-200 hover:border-purple-300 hover:bg-purple-50 hover:text-gray-900 transition-all duration-200"
                    >
                      Enter Manually
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {state.organization.isInferred && (
                    <div className="flex items-center space-x-3 p-4 bg-amber-50 border border-amber-200 rounded-xl accent-border border-l-amber-500">
                      <AlertCircle className="h-5 w-5 text-amber-600" />
                      <div>
                        <p className="text-sm text-amber-800 font-medium">
                          We detected "{state.organization.name}" but you can modify it below
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="orgName" className="text-sm font-medium">
                      Organization Name
                    </Label>
                    <Input
                      id="orgName"
                      type="text"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="Enter your organization name"
                      required
                      className="input-focus h-11"
                    />
                  </div>

                  <div className="flex flex-col space-y-3">
                    <Button
                      onClick={handleContinue}
                      className="btn-gradient h-12 font-semibold"
                      disabled={!orgName.trim()}
                    >
                      Continue
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
