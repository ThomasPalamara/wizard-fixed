"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StepGuidance } from "@/components/ui/step-guidance"
import { CheckCircle, AlertCircle, Globe } from "lucide-react"
import { useWizard } from "../wizard-provider"
import { BackButton } from "@/components/ui/back-button"

export function WebsiteStep() {
  const { state, dispatch } = useWizard()
  const [website, setWebsite] = useState(state.organization.website)
  const [isDetecting, setIsDetecting] = useState(false)
  const [detectionResult, setDetectionResult] = useState<"success" | "failed" | null>(null)
  const [isManualInput, setIsManualInput] = useState(false)

  useEffect(() => {
    if (state.user.email && !state.organization.website) {
      detectWebsite()
    }
  }, [state.user.email])

  const detectWebsite = async () => {
    setIsDetecting(true)
    try {
      const emailDomain = state.user.email.split("@")[1]

      // Skip common email providers
      const commonProviders = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "aol.com", "icloud.com"]

      if (commonProviders.includes(emailDomain.toLowerCase())) {
        setDetectionResult("failed")
        setIsManualInput(true)
        setIsDetecting(false)
        return
      }

      // Simulate detection delay for better UX
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Construct website URL from email domain
      const possibleWebsite = `https://www.${emailDomain}`

      // Try to validate the website exists (simple check)
      try {
        const response = await fetch(`/api/validate-website?url=${encodeURIComponent(possibleWebsite)}`)
        const { exists } = await response.json()

        if (exists) {
          setWebsite(possibleWebsite)
          dispatch({
            type: "SET_ORGANIZATION",
            payload: { website: possibleWebsite },
          })
          setDetectionResult("success")
        } else {
          // Try without www
          const alternativeWebsite = `https://${emailDomain}`
          const altResponse = await fetch(`/api/validate-website?url=${encodeURIComponent(alternativeWebsite)}`)
          const { exists: altExists } = await altResponse.json()

          if (altExists) {
            setWebsite(alternativeWebsite)
            dispatch({
              type: "SET_ORGANIZATION",
              payload: { website: alternativeWebsite },
            })
            setDetectionResult("success")
          } else {
            setDetectionResult("failed")
            setIsManualInput(true)
          }
        }
      } catch (error) {
        // If validation fails, still suggest the website but allow manual input
        setWebsite(possibleWebsite)
        dispatch({
          type: "SET_ORGANIZATION",
          payload: { website: possibleWebsite },
        })
        setDetectionResult("success")
      }
    } catch (error) {
      setDetectionResult("failed")
      setIsManualInput(true)
    } finally {
      setIsDetecting(false)
    }
  }

  const handleContinue = () => {
    dispatch({
      type: "SET_ORGANIZATION",
      payload: { website },
    })
    dispatch({ type: "SET_STEP", payload: 6 })
  }

  const handleSkip = () => {
    dispatch({ type: "SET_STEP", payload: 7 })
  }

  return (
    <div className="flex gap-6 w-full max-w-5xl mx-auto">
      {/* Left Guidance Sidebar */}
      <div className="w-80 flex-shrink-0">
        <StepGuidance
          title="Website Detection" // Changed from "Website Analysis Setup" to "Website Detection"
          description="We'll analyze your website to understand your organization's mission, services, and audience. This helps create more accurate and relevant content."
          timeEstimate="1-2 minutes"
          tips={[
            "We'll automatically try to detect your website from your email domain",
            "Make sure your website is publicly accessible",
            "We analyze content, structure, and messaging to understand your organization",
          ]}
          nextStepPreview="AI will scrape and analyze your website content"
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
              <CardTitle className="text-2xl font-bold">Website Detection</CardTitle>
              <CardDescription>We'll try to find your organization's website automatically</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {isDetecting ? (
                <div className="text-center space-y-4">
                  <div className="animate-spin mx-auto h-8 w-8 border-2 border-secondary border-t-transparent rounded-full" />
                  <p className="text-muted-foreground">Searching for {state.organization.name}'s website...</p>
                </div>
              ) : detectionResult === "success" && !isManualInput ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
                    <CheckCircle
                      className="h-5 w-5"
                      style={{
                        color: "#1491dc",
                        filter: "drop-shadow(0 1px 2px rgba(20, 145, 220, 0.3))",
                      }}
                    />
                    <div className="flex-1">
                      <p className="font-medium">Website found!</p>
                      <p className="text-sm text-muted-foreground break-all">{website}</p>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-3">
                    <Button onClick={handleContinue} className="btn-gradient h-12">
                      Use This Website
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsManualInput(true)}
                      className="h-12 border-purple-200 hover:border-purple-300 hover:bg-purple-50 hover:text-gray-900 transition-all duration-200"
                    >
                      Enter Different URL
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {detectionResult === "failed" && (
                    <div className="flex items-center space-x-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <AlertCircle className="h-5 w-5 text-yellow-600" />
                      <div>
                        <p className="text-sm text-yellow-800">
                          We couldn't automatically detect your website. Please enter it manually.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="website">Website URL</Label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="website"
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://www.example.com"
                        className="pl-10 input-focus"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-3">
                    <Button onClick={handleContinue} className="btn-gradient h-12" disabled={!website.trim()}>
                      Continue
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleSkip}
                      className="h-12 border-purple-200 hover:border-purple-300 hover:bg-purple-50 hover:text-gray-900 transition-all duration-200 bg-transparent"
                    >
                      Skip for Now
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
