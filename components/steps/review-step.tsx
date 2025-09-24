"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StepGuidance } from "@/components/ui/step-guidance"
import { CheckCircle, Edit3 } from "lucide-react"
import { useWizard } from "../wizard-provider"
import { BackButton } from "@/components/ui/back-button"

export function ReviewStep() {
  const { state, dispatch } = useWizard()
  const [isEditing, setIsEditing] = useState(
    !state.organization.summary ||
      !state.organization.mission ||
      !state.organization.problem ||
      !state.organization.impact
  )
  const [summary, setSummary] = useState(state.organization.summary)
  const [mission, setMission] = useState(state.organization.mission)
  const [problem, setProblem] = useState(state.organization.problem)
  const [impact, setImpact] = useState(state.organization.impact)

  const handleSave = () => {
    dispatch({
      type: "SET_ORGANIZATION",
      payload: {
        summary,
        mission,
        problem,
        impact,
      },
    })
    setIsEditing(false)
  }

  const handleContinue = () => {
    if (isEditing) {
      handleSave()
    }
    dispatch({ type: "SET_STEP", payload: 8 })
  }

  return (
    <div className="flex gap-6 w-full max-w-5xl mx-auto">
      {/* Left Guidance Sidebar */}
      <div className="w-80 flex-shrink-0">
        <StepGuidance
          title="Review & Refine Your Summary & Mission"
          description="Review and perfect these details before proceeding."
          timeEstimate="3-5 minutes"
          tips={[
            "Be specific about your organization's unique value proposition",
            "Include key services, programs, or focus areas in your summary",
            "Your mission should reflect your core purpose and impact goals",
            "This content will be referenced throughout all generated materials",
          ]}
          nextStepPreview="Upload supporting documents to enrich your content"
        />
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="space-y-4">
          <div className="flex justify-start">
            <BackButton />
          </div>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold">Review & Refine Your Summary & Mission</CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Review your organization details before continuing.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Organization Details</h3>
                  {!isEditing && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditing(true)}
                      className="transition-all duration-300 hover:text-white hover:border-transparent"
                      style={{
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "linear-gradient(135deg, #2e0eb2 0%, #14006b 100%)"
                        e.currentTarget.style.color = "white"
                        e.currentTarget.style.borderColor = "transparent"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = ""
                        e.currentTarget.style.color = ""
                        e.currentTarget.style.borderColor = ""
                      }}
                    >
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  )}
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <p className="font-medium">{state.organization.name}</p>
                  {state.organization.website && (
                    <p className="text-sm text-muted-foreground">{state.organization.website}</p>
                  )}
                </div>
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="summary">Organization Summary</Label>
                    <Textarea
                      id="summary"
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Describe what your organization does, its focus areas, and key offerings..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mission">Mission Statement</Label>
                    <Textarea
                      id="mission"
                      value={mission}
                      onChange={(e) => setMission(e.target.value)}
                      placeholder="Enter your organization's mission, vision, and core values..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="problem">Problem Statement</Label>
                    <Textarea
                      id="problem"
                      value={problem}
                      onChange={(e) => setProblem(e.target.value)}
                      placeholder="What problem does your organization address? Who is affected and why it matters..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="impact">Impact Statement</Label>
                    <Textarea
                      id="impact"
                      value={impact}
                      onChange={(e) => setImpact(e.target.value)}
                      placeholder="Describe your outcomes and impact. Include metrics, stories, and changes created..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="flex flex-col space-y-3">
                    <Button
                      onClick={handleSave}
                      className="btn-gradient h-12"
                      disabled={!summary.trim() || !mission.trim() || !problem.trim() || !impact.trim()}
                    >
                      Save Changes
                    </Button>
                    {state.organization.summary && state.organization.mission && (
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div
                    className="flex items-center space-x-3 p-4 rounded-lg"
                    style={{ backgroundColor: "rgba(20, 145, 220, 0.1)", border: "1px solid rgba(20, 145, 220, 0.2)" }}
                  >
                    <CheckCircle
                      className="h-5 w-5"
                      style={{
                        color: "#1491dc",
                        filter: "drop-shadow(0 1px 2px rgba(20, 145, 220, 0.3))",
                      }}
                    />
                    <p
                      className="text-sm font-medium"
                      style={{
                        color: "#1491dc",
                      }}
                    >
                      Information looks good!
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 bg-card border rounded-lg">
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">SUMMARY</h4>
                      <p className="text-sm leading-relaxed">{summary}</p>
                    </div>
                    <div className="p-4 bg-card border rounded-lg">
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">MISSION</h4>
                      <p className="text-sm leading-relaxed">{mission}</p>
                    </div>
                    <div className="p-4 bg-card border rounded-lg">
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">PROBLEM</h4>
                      <p className="text-sm leading-relaxed">{problem}</p>
                    </div>
                    <div className="p-4 bg-card border rounded-lg">
                      <h4 className="font-medium text-sm text-muted-foreground mb-2">IMPACT</h4>
                      <p className="text-sm leading-relaxed">{impact}</p>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-3">
                    <Button
                      onClick={handleContinue}
                      className="w-full h-12 text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 hover:-translate-y-0.5"
                      style={{
                        backgroundColor: "#2e0eb2",
                        color: "white",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#3d1bc7"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#2e0eb2"
                      }}
                    >
                      Continue to Next Step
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
