"use client"

import type React from "react"

import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react"
import { useLocalStorage } from "@/hooks/use-local-storage"

interface WizardState {
  currentStep: number
  totalSteps: number
  user: {
    email: string
    name: string
    isAuthenticated: boolean
  }
  organization: {
    name: string
    website: string
    summary: string
    mission: string
    problem: string
    impact: string
    isInferred: boolean
  }
  uploads: File[]
  voice: {
    tones: string[]
    customTones: string[]
  }
  outputs: {
    keystoneMessage: string
    twoPager: string
    personas: string[]
  }
  isLoading: boolean
  error: string | null
  lastSaved: string | null
}

type WizardAction =
  | { type: "SET_STEP"; payload: number }
  | { type: "SET_USER"; payload: Partial<WizardState["user"]> }
  | { type: "SET_ORGANIZATION"; payload: Partial<WizardState["organization"]> }
  | { type: "SET_UPLOADS"; payload: File[] }
  | { type: "SET_VOICE"; payload: Partial<WizardState["voice"]> }
  | { type: "SET_OUTPUTS"; payload: Partial<WizardState["outputs"]> }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "LOAD_STATE"; payload: Partial<WizardState> }
  | { type: "SAVE_STATE" }
  | { type: "RESET_STATE" }

const initialState: WizardState = {
  currentStep: 1,
  totalSteps: 11, // Updated total steps to 11 to include new intro step
  user: {
    email: "",
    name: "",
    isAuthenticated: false,
  },
  organization: {
    name: "",
    website: "",
    summary: "",
    mission: "",
    problem: "",
    impact: "",
    isInferred: false,
  },
  uploads: [],
  voice: {
    tones: [],
    customTones: [],
  },
  outputs: {
    keystoneMessage: "",
    twoPager: "",
    personas: [],
  },
  isLoading: false,
  error: null,
  lastSaved: null,
}

function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case "SET_STEP":
      return { ...state, currentStep: action.payload, error: null }
    case "SET_USER":
      return { ...state, user: { ...state.user, ...action.payload }, error: null }
    case "SET_ORGANIZATION":
      return { ...state, organization: { ...state.organization, ...action.payload }, error: null }
    case "SET_UPLOADS":
      return { ...state, uploads: action.payload, error: null }
    case "SET_VOICE":
      return { ...state, voice: { ...state.voice, ...action.payload }, error: null }
    case "SET_OUTPUTS":
      return { ...state, outputs: { ...state.outputs, ...action.payload }, error: null }
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }
    case "SET_ERROR":
      return { ...state, error: action.payload, isLoading: false }
    case "LOAD_STATE":
      return { ...state, ...action.payload }
    case "SAVE_STATE":
      return { ...state, lastSaved: new Date().toISOString() }
    case "RESET_STATE":
      return initialState
    default:
      return state
  }
}

const WizardContext = createContext<{
  state: WizardState
  dispatch: React.Dispatch<WizardAction>
  saveProgress: () => void
  loadProgress: () => void
  clearProgress: () => void
} | null>(null)

export function WizardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(wizardReducer, initialState)
  const [savedState, setSavedState] = useLocalStorage<Partial<WizardState> | null>("wizard_progress", null)

  // Auto-save progress on state changes (debounced)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (state.currentStep > 1 && state.user.isAuthenticated) {
        saveProgress()
      }
    }, 1000)

    return () => clearTimeout(timeoutId)
  }, [state])

  // Load saved progress on mount
  useEffect(() => {
    if (savedState && !state.user.isAuthenticated) {
      loadProgress()
    }
  }, [])

  const saveProgress = () => {
    try {
      // Don't save file uploads to localStorage (too large)
      const stateToSave = {
        ...state,
        uploads: [], // Clear uploads for storage
        lastSaved: new Date().toISOString(),
      }
      setSavedState(stateToSave)
      dispatch({ type: "SAVE_STATE" })
    } catch (error) {
      console.error("Failed to save progress:", error)
      dispatch({ type: "SET_ERROR", payload: "Failed to save progress" })
    }
  }

  const loadProgress = () => {
    try {
      if (savedState) {
        dispatch({ type: "LOAD_STATE", payload: savedState })
      }
    } catch (error) {
      console.error("Failed to load progress:", error)
      dispatch({ type: "SET_ERROR", payload: "Failed to load saved progress" })
    }
  }

  const clearProgress = () => {
    try {
      setSavedState(null)
      dispatch({ type: "RESET_STATE" })
    } catch (error) {
      console.error("Failed to clear progress:", error)
    }
  }

  return (
    <WizardContext.Provider value={{ state, dispatch, saveProgress, loadProgress, clearProgress }}>
      {children}
    </WizardContext.Provider>
  )
}

export function useWizard() {
  const context = useContext(WizardContext)
  if (!context) {
    throw new Error("useWizard must be used within a WizardProvider")
  }
  return context
}
