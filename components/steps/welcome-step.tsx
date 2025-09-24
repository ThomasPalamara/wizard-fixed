"use client"

import { useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useWizard } from "../wizard-provider"
import { BackButton } from "../ui/back-button"

export function WelcomeStep() {
  const { state, dispatch } = useWizard()

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({ type: "SET_STEP", payload: 4 }) // Go to organization step
    }, 4000)

    return () => clearTimeout(timer)
  }, [dispatch])

  const organizationName = state.organization.name || "Your Organization"

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="mb-6">
        <BackButton />
      </div>
      <Card className="w-full shadow-lg border-purple-100">
        <CardHeader className="text-center pb-6">
          <div className="mb-4 flex justify-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#2e0eb2] to-[#14006b] rounded-full flex items-center justify-center shadow-lg">
              <div className="text-white text-2xl">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="animate-spin">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-[#2e0eb2] to-[#14006b] bg-clip-text text-card-foreground">
            We're identifying your organization!
          </CardTitle>
          <CardDescription className="text-base leading-relaxed">
            We're just running some AI magic in the background to get you started. We'll take you to the next page when
            we're done.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-center mb-6">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-[#2e0eb2] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-2 h-2 bg-[#2e0eb2] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-2 h-2 bg-[#2e0eb2] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>

          <div className="space-y-4 text-center">
            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 bg-[#2e0eb2] rounded-full" />
              <span className="text-sm font-medium text-gray-700">AI advice built on trusted BRIDGE curriculum</span>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 bg-[#2e0eb2] rounded-full" />
              <span className="text-sm font-medium text-gray-700">
                Our approach to AI: trusted, ethical, responsible
              </span>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-2 h-2 bg-[#2e0eb2] rounded-full" />
              <span className="text-sm font-medium text-gray-700">Created with nonprofits for nonprofits</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
