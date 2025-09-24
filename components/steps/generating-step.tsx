"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle, Sparkles, Brain, FileText, Users } from "lucide-react";
import { useWizard } from "../wizard-provider";
import { StepGuidance } from "@/components/ui/step-guidance";

const generationSteps = [
  { id: 1, label: "Analyzing organization data", duration: 2000, icon: Brain },
  { id: 2, label: "Processing voice tones", duration: 1500, icon: Sparkles },
  {
    id: 3,
    label: "Generating keystone message",
    duration: 3000,
    icon: FileText,
  },
  { id: 4, label: "Creating 2-pager content", duration: 4000, icon: FileText },
  { id: 5, label: "Identifying target personas", duration: 2500, icon: Users },
  { id: 6, label: "Finalizing outputs", duration: 1000, icon: CheckCircle },
];

export function GeneratingStep() {
  const { state, dispatch } = useWizard();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    const processSteps = async () => {
      for (let i = 0; i < generationSteps.length; i++) {
        setCurrentStepIndex(i);
        await new Promise((resolve) =>
          setTimeout(resolve, generationSteps[i].duration)
        );
        setCompletedSteps((prev) => [...prev, generationSteps[i].id]);
      }

      // Move to outputs step
      setTimeout(() => {
        dispatch({ type: "SET_STEP", payload: 11 });
      }, 1000);
    };

    processSteps();
  }, [state.organization, state.voice, dispatch]);

  const progress = ((completedSteps.length / generationSteps.length) * 100) / 2;

  return (
    <div className="flex gap-6 w-full max-w-5xl mx-auto">
      {/* Left Guidance Sidebar */}
      <div className="w-80 flex-shrink-0">
        <StepGuidance
          title="AI Content Generation"
          description="Our AI is now creating your personalized organizational content based on all the information you've provided."
          timeEstimate="2-3 minutes"
          tips={[
            "The AI analyzes your organization data and voice preferences",
            "We're generating a keystone message, 2-page summary, and target personas",
            "This process combines all your inputs into cohesive, professional content",
          ]}
          nextStepPreview="Review and customize your generated content"
        />
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="space-y-4">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-purple-600" />
              <span>AI is crafting your personalized content...</span>
            </div>
            <div className="w-full bg-purple-100 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${progress}%`,
                  background:
                    "linear-gradient(90deg, #2e0eb2 0%, #14006b 100%)",
                }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round(progress)}% complete
            </p>
          </div>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2">
                <Sparkles className="h-6 w-6 text-secondary" />
                Generating Content
              </CardTitle>
              <CardDescription>
                Creating your personalized organizational content based on your
                inputs
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {generationSteps.map((step, index) => {
                  const isCompleted = completedSteps.includes(step.id);
                  const isCurrent = currentStepIndex === index;
                  const isPending = index > currentStepIndex;
                  const IconComponent = step.icon;

                  return (
                    <div key={step.id} className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        {isCompleted ? (
                          <CheckCircle
                            className="h-5 w-5"
                            style={{
                              color: "#1491dc",
                              filter:
                                "drop-shadow(0 1px 2px rgba(20, 145, 220, 0.3))",
                            }}
                          />
                        ) : isCurrent ? (
                          <div className="animate-spin h-5 w-5 border-2 border-secondary border-t-transparent rounded-full" />
                        ) : (
                          <IconComponent className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                      <p
                        className={`text-sm ${
                          isCompleted
                            ? "font-medium"
                            : isCurrent
                            ? "text-foreground font-medium"
                            : "text-muted-foreground"
                        }`}
                        style={
                          isCompleted
                            ? {
                                color: "#1491dc",
                              }
                            : {}
                        }
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="text-center">
                <div className="inline-flex items-center space-x-2 text-sm text-muted-foreground">
                  <div className="animate-pulse h-2 w-2 bg-secondary rounded-full" />
                  <span>This may take a few moments...</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
