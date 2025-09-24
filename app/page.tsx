import { WizardProvider } from "@/components/wizard-provider"
import { WizardFlow } from "@/components/wizard-flow"
import { ErrorBoundary } from "@/components/error-boundary"

export default function Home() {
  return (
    <ErrorBoundary>
      <WizardProvider>
        <main className="min-h-screen bg-background">
          <WizardFlow />
        </main>
      </WizardProvider>
    </ErrorBoundary>
  )
}
