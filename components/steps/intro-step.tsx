"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useWizard } from "../wizard-provider"
import { FileText, Users, Target, ArrowRight } from "lucide-react"

export function IntroStep() {
  const { dispatch } = useWizard()

  const handleContinue = () => {
    dispatch({ type: "SET_STEP", payload: 2 })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <Badge
            variant="secondary"
            className="bg-purple-100 px-4 py-2 text-sm font-medium"
            style={{ color: "#b346c8" }}
          >
            AI-Powered Wizard
          </Badge>
          <h1 className="font-bold text-gray-900 text-balance text-5xl">
            3 Essential Outputs for Your Organization with
            <span className="bg-gradient-to-r from-[#2e0eb2] to-[#14006b] bg-clip-text text-transparent">
              {" "}
              BRIDGE AI
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
            In just a few steps, you'll receive an executive summary, keystone story, and target personas — your
            foundation for impact!
          </p>
          <div className="pt-4">
            <button
              onClick={handleContinue}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold h-14 rounded-md cursor-pointer shadow-lg hover:shadow-xl transition-all duration-200 border-0 outline-0"
              style={{
                backgroundImage: "linear-gradient(135deg, #2e0eb2 0%, #14006b 100%)",
                backgroundColor: "#2e0eb2",
                color: "#ffffff",
                fontWeight: "600",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundImage = "linear-gradient(135deg, #2a0da0 0%, #120060 100%)"
                e.currentTarget.style.backgroundColor = "#2a0da0"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundImage = "linear-gradient(135deg, #2e0eb2 0%, #14006b 100%)"
                e.currentTarget.style.backgroundColor = "#2e0eb2"
              }}
            >
              <span style={{ color: "#ffffff" }}>Start Using BRIDGE AI</span>
              <ArrowRight className="w-5 h-5 ml-2" style={{ color: "#ffffff" }} />
            </button>
            <p className="text-sm text-gray-500 mt-4 mb-8">BRIDGE AI is still in Beta and may make mistakes</p>
          </div>
        </div>
      </div>

      {/* What You'll Get */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-center text-gray-900">What You'll Receive</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-2 border-purple-100 hover:border-purple-200 transition-colors">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" style={{ color: "#b346c8" }} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">2-Page Executive Summary</h3>
              <p className="text-gray-600 text-sm">
                Professional overview of your organization, mission, and strategic positioning ready for investors,
                partners, or stakeholders.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-100 hover:border-purple-200 transition-colors">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                <Target className="w-6 h-6" style={{ color: "#b346c8" }} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Keystone Story</h3>
              <p className="text-gray-600 text-sm">
                Your core narrative that captures your organization's purpose, impact, and unique value proposition in a
                compelling format.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-100 hover:border-purple-200 transition-colors">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                <Users className="w-6 h-6" style={{ color: "#b346c8" }} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Target Personas</h3>
              <p className="text-gray-600 text-sm">
                Detailed profiles of your key audiences with insights on their needs, motivations, and how to
                effectively engage them.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Process Preview */}
      <div className="relative bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 rounded-2xl p-8 border border-purple-100 shadow-sm">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100/20 to-blue-100/20 rounded-2xl"></div>
        <div className="relative space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#2e0eb2] to-[#14006b] bg-clip-text text-transparent">
              Simple 4-Step Process
            </h3>
            <p className="text-gray-600">Get your essential outputs in minutes</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-8 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-purple-200 via-blue-200 to-indigo-200"></div>

            <div className="relative bg-white rounded-xl p-4 shadow-sm border border-purple-100 hover:shadow-md transition-all duration-200 group">
              <div className="text-center space-y-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2e0eb2] to-[#14006b] text-white rounded-full flex items-center justify-center mx-auto text-lg font-bold shadow-lg group-hover:scale-110 transition-transform duration-200">
                    1
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-br from-purple-200/50 to-blue-200/50 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Share Info</h4>
                  <p className="text-sm text-gray-600">Tell us about your organization</p>
                </div>
              </div>
            </div>

            <div className="relative bg-white rounded-xl p-4 shadow-sm border border-purple-100 hover:shadow-md transition-all duration-200 group">
              <div className="text-center space-y-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2e0eb2] to-[#14006b] text-white rounded-full flex items-center justify-center mx-auto text-lg font-bold shadow-lg group-hover:scale-110 transition-transform duration-200">
                    2
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-br from-purple-200/50 to-blue-200/50 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">AI Analysis</h4>
                  <p className="text-sm text-gray-600">We analyze your website content</p>
                </div>
              </div>
            </div>

            <div className="relative bg-white rounded-xl p-4 shadow-sm border border-purple-100 hover:shadow-md transition-all duration-200 group">
              <div className="text-center space-y-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2e0eb2] to-[#14006b] text-white rounded-full flex items-center justify-center mx-auto text-lg font-bold shadow-lg group-hover:scale-110 transition-transform duration-200">
                    3
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-br from-purple-200/50 to-blue-200/50 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Add Context</h4>
                  <p className="text-sm text-gray-600">Upload supporting documents</p>
                </div>
              </div>
            </div>

            <div className="relative bg-white rounded-xl p-4 shadow-sm border border-purple-100 hover:shadow-md transition-all duration-200 group">
              <div className="text-center space-y-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2e0eb2] to-[#14006b] text-white rounded-full flex items-center justify-center mx-auto text-lg font-bold shadow-lg group-hover:scale-110 transition-transform duration-200">
                    4
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-br from-purple-200/50 to-blue-200/50 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Get Results</h4>
                  <p className="text-sm text-gray-600">Receive your custom content</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
