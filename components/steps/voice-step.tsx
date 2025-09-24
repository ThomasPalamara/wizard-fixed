"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StepGuidance } from "@/components/ui/step-guidance"
import { X, Plus, Sparkles, Loader2 } from "lucide-react"
import { useWizard } from "../wizard-provider"
import { BackButton } from "@/components/ui/back-button"

const generateIntelligentTones = async (orgData: any) => {
  try {
    const response = await fetch("/api/generate-tones", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        organization: orgData,
      }),
    })

    const result = await response.json()
    if (result.success && result.data.tags) {
      return result.data.tags.map((tag: string) => tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase())
    }
  } catch (error) {
    console.error("Failed to generate intelligent tones:", error)
  }

  // Fallback to basic tones if API fails
  return ["Professional", "Trustworthy", "Expert", "Reliable", "Innovative", "Customer-focused"]
}

export function VoiceStep() {
  const { state, dispatch } = useWizard()
  const [generatedTones, setGeneratedTones] = useState<string[]>([])
  const [selectedTones, setSelectedTones] = useState<string[]>(state.voice.tones)
  const [customTones, setCustomTones] = useState<string[]>(state.voice.customTones)
  const [newCustomTone, setNewCustomTone] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [showLoadingScreen, setShowLoadingScreen] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isLoadingTones, setIsLoadingTones] = useState(true)

  useEffect(() => {
    const loadTones = async () => {
      setIsLoadingTones(true)
      const intelligentTones = await generateIntelligentTones(state.organization)
      setGeneratedTones(intelligentTones)

      // Auto-select first 3-4 tones if none are selected
      if (selectedTones.length === 0) {
        setSelectedTones(intelligentTones.slice(0, 4))
      }
      setIsLoadingTones(false)
    }

    loadTones()
  }, [state.organization])

  const toggleTone = (tone: string) => {
    setSelectedTones((prev) => (prev.includes(tone) ? prev.filter((t) => t !== tone) : [...prev, tone]))
  }

  const addCustomTone = () => {
    if (newCustomTone.trim() && !customTones.includes(newCustomTone.trim())) {
      const newTone = newCustomTone.trim()
      setCustomTones((prev) => [...prev, newTone])
      setSelectedTones((prev) => [...prev, newTone])
      setNewCustomTone("")
    }
  }

  const removeCustomTone = (tone: string) => {
    setCustomTones((prev) => prev.filter((t) => t !== tone))
    setSelectedTones((prev) => prev.filter((t) => t !== tone))
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    setShowLoadingScreen(true)
    setLoadingProgress(0)

    // Save current voice settings
    dispatch({
      type: "SET_VOICE",
      payload: {
        tones: selectedTones,
        customTones,
      },
    })

    try {
      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          organization: state.organization,
          voice: { tones: selectedTones, customTones },
        }),
      })

      const result = await response.json()
      console.log("[v0] API Response:", result) // Added debug log to see API response

      // Simulate progress for better UX
      for (let i = 0; i < 3; i++) {
        await new Promise((resolve) => setTimeout(resolve, 1000))
        setLoadingProgress(((i + 1) / 3) * 100)
      }

      if (result.success) {
        console.log("[v0] Setting outputs:", result.data) // Added debug log to see what data is being set
        dispatch({
          type: "SET_OUTPUTS",
          payload: result.data,
        })
      } else {
        throw new Error(result.error || "Content generation failed")
      }
    } catch (error) {
      console.error("Content generation failed:", error)
      const fallbackOutputs = {
        keystoneMessage: "",
        twoPager: "",
        personas: [],
      }
      console.log("[v0] Using fallback outputs:", fallbackOutputs) // Added debug log for fallback
      dispatch({ type: "SET_OUTPUTS", payload: fallbackOutputs })
    }

    setIsGenerating(false)
    setShowLoadingScreen(false)
    dispatch({ type: "SET_STEP", payload: 10 })
  }

  if (showLoadingScreen) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="p-8 text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <Loader2 className="h-16 w-16 animate-spin" style={{ color: "#ac3ac2" }} />
              <Sparkles
                className="h-8 w-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{ color: "#c364da" }}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Generating Your Content</h3>
            <p className="text-muted-foreground">Creating personalized content based on your selected voice tones...</p>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${loadingProgress}%`,
                  background: "linear-gradient(90deg, #ac3ac2 0%, #c364da 100%)",
                }}
              />
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-center space-x-2">
                <div
                  className={`w-2 h-2 rounded-full ${loadingProgress >= 33 ? "" : "bg-gray-300"}`}
                  style={
                    loadingProgress >= 33
                      ? {
                          background: "linear-gradient(135deg, #ac3ac2 0%, #c364da 100%)",
                        }
                      : {}
                  }
                />
                <span
                  style={
                    loadingProgress >= 33
                      ? {
                          background: "linear-gradient(135deg, #ac3ac2 0%, #c364da 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }
                      : {}
                  }
                >
                  Keystone Message
                </span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div
                  className={`w-2 h-2 rounded-full ${loadingProgress >= 66 ? "" : "bg-gray-300"}`}
                  style={
                    loadingProgress >= 66
                      ? {
                          background: "linear-gradient(135deg, #ac3ac2 0%, #c364da 100%)",
                        }
                      : {}
                  }
                />
                <span
                  style={
                    loadingProgress >= 66
                      ? {
                          background: "linear-gradient(135deg, #ac3ac2 0%, #c364da 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }
                      : {}
                  }
                >
                  Two-Pager Summary
                </span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div
                  className={`w-2 h-2 rounded-full ${loadingProgress >= 100 ? "" : "bg-gray-300"}`}
                  style={
                    loadingProgress >= 100
                      ? {
                          background: "linear-gradient(135deg, #ac3ac2 0%, #c364da 100%)",
                        }
                      : {}
                  }
                />
                <span
                  style={
                    loadingProgress >= 100
                      ? {
                          background: "linear-gradient(135deg, #ac3ac2 0%, #c364da 100%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }
                      : {}
                  }
                >
                  User Personas
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="flex gap-6 w-full max-w-5xl mx-auto">
      {/* Left Guidance Sidebar */}
      <div className="w-80 flex-shrink-0">
        <StepGuidance
          title="Define Your Brand Voice"
          description="Your voice tones shape how all content will be written. We've analyzed your organization and suggested tones that match your brand. Review and customize them to ensure perfect alignment."
          timeEstimate="2-3 minutes"
          tips={[
            "Select 3-5 tones for the best balance of personality and consistency",
            "Consider your audience - formal tones for B2B, friendly tones for consumer-facing",
            "Add custom tones that capture your unique brand personality",
            "These tones will influence your executive summary, keystone story, and personas",
          ]}
          nextStepPreview="AI will generate your personalized content using these voice tones"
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
              <CardTitle className="text-2xl font-bold">Review Your Voice</CardTitle>
              <CardDescription>
                We've analyzed your organization and suggested these voice tones. Review, adjust, and add any custom
                tones that fit your brand.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center space-x-2 mb-3">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <h3 className="font-medium text-card-foreground">Your organisational tones</h3>
                    <span
                      className="inline-flex items-center justify-center rounded-md px-2 py-1.5 text-xs font-medium text-[#1491dc] border-0"
                      style={{ backgroundColor: "rgba(20, 145, 220, 0.1)" }}
                    >
                      Based on your organization
                    </span>
                  </div>
                  {isLoadingTones ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin" style={{ color: "#ac3ac2" }} />
                      <span className="ml-2 text-muted-foreground">Analyzing your organization...</span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {generatedTones.map((tone) => (
                        <button
                          key={tone}
                          onClick={() => toggleTone(tone)}
                          className={`inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm font-medium cursor-pointer transition-all duration-200 ${
                            selectedTones.includes(tone)
                              ? "bg-[#2e0eb2] text-white border-0 shadow-sm"
                              : "text-gray-700 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 hover:text-gray-900"
                          }`}
                        >
                          {tone}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <h3 className="font-medium">Add Custom Tones</h3>
                  <div className="flex space-x-2">
                    <Input
                      value={newCustomTone}
                      onChange={(e) => setNewCustomTone(e.target.value)}
                      placeholder="Add a custom tone..."
                      onKeyPress={(e) => e.key === "Enter" && addCustomTone()}
                    />
                    <Button
                      onClick={addCustomTone}
                      size="sm"
                      disabled={!newCustomTone.trim()}
                      className="bg-gradient-to-br from-[#2e0eb2] to-[#14006b] hover:from-[#2e0eb2] hover:to-[#14006b] text-white border-0"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {customTones.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {customTones.map((tone) => (
                        <div
                          key={tone}
                          className={`inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm font-medium cursor-pointer transition-all duration-200 ${
                            selectedTones.includes(tone)
                              ? "bg-[#2e0eb2] text-white border-0 shadow-sm"
                              : "text-gray-700 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 hover:text-gray-900"
                          }`}
                        >
                          <span onClick={() => toggleTone(tone)}>{tone}</span>
                          <X
                            className="h-3 w-3 ml-1 hover:text-red-500 cursor-pointer"
                            onClick={() => removeCustomTone(tone)}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {selectedTones.length > 0 && (
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-2">Selected Voice Tones ({selectedTones.length})</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTones.map((tone) => (
                      <span
                        key={tone}
                        className="inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm font-medium bg-purple-100 text-purple-800 border-purple-200"
                      >
                        {tone}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <Button
                onClick={handleGenerate}
                className="w-full btn-gradient h-12" // Added h-12 to match sign in button height
                disabled={selectedTones.length === 0 || isGenerating}
              >
                {isGenerating ? "Generating Content..." : `Generate Content with ${selectedTones.length} tones`}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
