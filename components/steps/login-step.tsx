"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useWizard } from "../wizard-provider"
import { Clock, Target, FileText, Users } from "lucide-react"

export function LoginStep() {
  const { state, dispatch } = useWizard()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLogin, setIsLogin] = useState(true)
  const [name, setName] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    dispatch({ type: "SET_LOADING", payload: true })

    try {
      // Simulate authentication
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Infer organization name from email domain
      const domain = email.split("@")[1]
      const orgName = domain?.split(".")[0] || ""

      dispatch({
        type: "SET_USER",
        payload: {
          email,
          name: name || email.split("@")[0],
          isAuthenticated: true,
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

      dispatch({ type: "SET_STEP", payload: 2 })
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Authentication failed. Please try again." })
    } finally {
      dispatch({ type: "SET_LOADING", payload: false })
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-gradient-to-br from-[#2e0eb2] to-[#14006b] rounded-full flex items-center justify-center shadow-lg">
            <div className="text-white text-3xl">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#2e0eb2] to-[#14006b] bg-clip-text text-transparent">
            Transform Your Organization's Story
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            In just 10 minutes, our AI wizard will analyze your organization and create professional content that would
            typically take hours to develop.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-purple-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#2e0eb2]" />
              </div>
              <h3 className="font-semibold text-gray-900">2-Page Executive Summary</h3>
            </div>
            <p className="text-sm text-gray-600">
              Professional overview ready for investors, partners, or stakeholders
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-purple-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-[#2e0eb2]" />
              </div>
              <h3 className="font-semibold text-gray-900">Keystone Story</h3>
            </div>
            <p className="text-sm text-gray-600">Compelling narrative that captures your mission and impact</p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm border border-purple-100">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-[#2e0eb2]" />
              </div>
              <h3 className="font-semibold text-gray-900">Target Personas</h3>
            </div>
            <p className="text-sm text-gray-600">Detailed profiles of your ideal customers and stakeholders</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 border border-purple-100">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Clock className="w-5 h-5 text-[#2e0eb2]" />
            <span className="font-semibold text-[#2e0eb2]">10 minutes well spent</span>
          </div>
          <p className="text-gray-700 text-center">
            Save 20+ hours of content creation. Get professional materials that typically cost thousands in consulting
            fees.
          </p>
        </div>
      </div>

      <Card className="w-full max-w-md mx-auto shadow-lg border-purple-100 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-purple-100/50 hover:-translate-y-1">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-bold text-gray-900">
            {isLogin ? "Continue Your Journey" : "Start Your Transformation"}
          </CardTitle>
          <CardDescription className="text-base leading-relaxed">
            {isLogin
              ? "Sign in to access your AI-powered content wizard"
              : "Create your account and unlock professional content in minutes"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required={!isLogin}
                  className="input-focus h-11"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="input-focus h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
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
              ) : isLogin ? (
                "Sign In"
              ) : (
                "Create Account"
              )}
            </Button>

            {state.error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700 text-center">{state.error}</p>
              </div>
            )}
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-[#2e0eb2] hover:text-[#14006b] hover:underline transition-colors font-medium"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
