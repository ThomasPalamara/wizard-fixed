"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StepGuidance } from "@/components/ui/step-guidance"
import { useWizard } from "../wizard-provider"
import { BackButton } from "@/components/ui/back-button"

export function EmailStep() {
  const { state, dispatch } = useWizard()
  const [email, setEmail] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    dispatch({ type: "SET_LOADING", payload: true })

    try {
      // Simulate email validation
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Infer organization name from email domain
      const domain = email.split("@")[1]
      const orgName = domain?.split(".")[0] || ""

      dispatch({
        type: "SET_USER",
        payload: {
          email,
          name: email.split("@")[0], // Use email prefix as default name since first name field is removed
          isAuthenticated: false, // Not requiring authentication yet
        },
      })

      if (orgName && orgName !== "gmail" && orgName !== "yahoo" && orgName !== "hotmail") {
        dispatch({
          type: "SET_ORGANIZATION",
          payload: {
            name: orgName.charAt(0).toUpperCase() + orgName.slice(1),
            isInferred: true,
          },
        })
      }

      dispatch({ type: "SET_STEP", payload: 3 }) // Go to welcome step
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Please check your email and try again." })
    } finally {
      dispatch({ type: "SET_LOADING", payload: false })
    }
  }

  return (
    <div className="flex gap-6 w-full max-w-5xl mx-auto">
      {/* Left Guidance Sidebar */}
      <div className="w-80 flex-shrink-0">
        <StepGuidance
          title="Let's Get Started"
          description="We'll identify your organisation from your email and get you started with personalized content."
          timeEstimate="1 minute"
          tips={[
            "Use your work email if possible - we can often detect your organization",
            "Your information is secure and will only be used for this session",
          ]}
          nextStepPreview="We'll identify your organisation"
        />
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="space-y-4">
          <div className="flex justify-start">
            <BackButton />
          </div>

          <Card className="shadow-lg border-purple-100 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-purple-100/50 hover:-translate-y-1">
            <CardHeader className="text-center pb-6">
              <div className="mb-4 flex justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#2e0eb2] to-[#14006b] rounded-full flex items-center justify-center shadow-lg">
                  <div className="text-white text-2xl">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="animate-spin-slow">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                </div>
              </div>
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-[#2e0eb2] to-[#14006b] bg-clip-text text-card-foreground">
                Welcome to BRIDGE AI
              </CardTitle>
              <CardDescription className="text-base leading-relaxed">
                Get started with BRIDGE AI. Just enter your email to begin.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="input-focus h-11"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 btn-gradient text-base font-semibold"
                  disabled={state.isLoading}
                >
                  {state.isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="star-loading w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Please wait...</span>
                    </div>
                  ) : (
                    "Identify your organisation"
                  )}
                </Button>

                {state.error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-700 text-center">{state.error}</p>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
