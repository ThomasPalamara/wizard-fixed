"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RefreshCw, Download, Globe, Maximize2, Minimize2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useWizard } from "../wizard-provider";
import { StepGuidance } from "@/components/ui/step-guidance";
import { NonprofitCanvas } from "../outputs/nonprofit-canvas";
import { KeystoneCanvas } from "../outputs/keystone-canvas";
import { PersonasCanvas } from "../outputs/personas-canvas";

interface NonprofitData {
  organizationName: string; // Added for download formatting
  mission: string;
  about: string;
  problem: string;
  impact: string[];
  programs: string[];
  fundingNeeds: Array<{
    title: string;
    amount: string;
    impact: string;
  }>;
  contact: {
    website: string;
    email: string;
    phone: string;
    social: {
      facebook: string;
      twitter: string;
      linkedin: string;
    };
    address: string;
  };
  branding: {
    logoUrl: string;
    colors: string[];
    fonts: string[];
  };
}

interface KeystoneStory {
  story: string;
  wordCount: number;
  sections: {
    problem: string;
    solution: string;
    vision: string;
  };
  themes: string[]; // Added for download formatting
  callToAction: string; // Added for download formatting
}

interface Persona {
  id: number; // Added for consistency with generated data
  title: string; // Changed from 'name' for clarity
  description: string; // Added for generated personas
  demographics: string;
  goals: string[];
  challenges: string[];
  motivations: string[];
  relevant_context: string[];
  painPoints?: string; // Added for generated personas
  reasoning: string; // Added for download formatting
  communication: string; // Added for download formatting
  name: string; // Added for download formatting
}

interface PersonasData {
  personas: Persona[];
  methodology?: string; // Added for generated personas
  keyInsights?: string[]; // Added for generated personas
}

type OutputType = "nonprofit" | "keystone" | "personas";

const sampleNonprofitData = {
  organizationName: "",
  mission: "",
  about: "",
  problem: "",
  impact: [],
  programs: [],
  fundingNeeds: [],
  contact: {
    website: "",
    email: "",
    phone: "",
    social: {
      facebook: "",
      twitter: "",
      linkedin: "",
    },
    address: "",
  },
  branding: {
    logoUrl: "",
    colors: [],
    fonts: [],
  },
};

const sampleKeystoneStory = {
  story: "",
  wordCount: 0,
  sections: {
    problem: "",
    solution: "",
    vision: "",
  },
  themes: [],
  callToAction: "",
};

const samplePersonasData = {
  personas: [],
  methodology: "",
  keyInsights: [],
};

export function OutputsStep() {
  const { state, dispatch } = useWizard();
  console.log("[v0] useWizard state:", state);
  console.log("[v0] organization data", state.organization);
  console.log("[v0] outputs data", state.outputs);
  console.log(
    "[v0] state.organization.mission ? state.organization.mission : sampleNonprofitData.mission:",
    state.organization.mission
      ? state.organization.mission
      : sampleNonprofitData.mission
  );

  const [activeTab, setActiveTab] = useState<OutputType>("nonprofit");
  console.log("[v0] activeTab:", activeTab);

  const [nonprofitData, setNonprofitData] = useState(() => {
    const initialData = (() => {
      // Prefer parsing the generated twoPager JSON if present
      const twoPagerStr = state.outputs?.twoPager;
      if (twoPagerStr && typeof twoPagerStr === "string") {
        try {
          const parsed = JSON.parse(twoPagerStr);
          const mapped = {
            ...sampleNonprofitData,
            organizationName:
              state.organization.name || sampleNonprofitData.organizationName,
            mission:
              parsed.mission ||
              state.organization.mission ||
              sampleNonprofitData.mission,
            about:
              parsed.about ||
              state.organization.summary ||
              sampleNonprofitData.about,
            problem:
              parsed.problem ||
              state.organization.problem ||
              sampleNonprofitData.problem,
            impact: Array.isArray(parsed.impact)
              ? parsed.impact
              : sampleNonprofitData.impact,
            programs: Array.isArray(parsed.programs)
              ? parsed.programs
              : sampleNonprofitData.programs,
            fundingNeeds: Array.isArray(parsed.fundingNeeds)
              ? parsed.fundingNeeds
              : sampleNonprofitData.fundingNeeds,
            contact: parsed.contact || sampleNonprofitData.contact,
            branding: parsed.branding || sampleNonprofitData.branding,
          };
          console.log("[v0] parsedTwoPager mapped nonprofitData", mapped);
          return mapped;
        } catch (e) {
          console.log("[v0] twoPagerParseError", e);
        }
      }
      // Fallback to state.organization fields
      const fallback = {
        ...sampleNonprofitData,
        organizationName:
          state.organization.name || sampleNonprofitData.organizationName,
        mission: state.organization.mission || sampleNonprofitData.mission,
        about: state.organization.summary || sampleNonprofitData.about,
        problem: state.organization.problem || sampleNonprofitData.problem,
        impact: state.organization.impact
          ? [state.organization.impact]
          : sampleNonprofitData.impact,
      };
      console.log("[v0] initialNonprofitFallback", fallback);
      return fallback;
    })();
    console.log("[v0] initial nonprofitData", initialData);
    return initialData;
  });

  // Keep Nonprofit canvas in sync with generated twoPager output
  // This runs when the API populates state.outputs.twoPager after initial mount
  // and ensures the canvas uses the most recent generated content.
  useEffect(() => {
    const twoPagerStr = state.outputs?.twoPager;
    console.log("[v0] effect twoPagerStr", twoPagerStr);
    if (twoPagerStr && typeof twoPagerStr === "string") {
      try {
        const parsed = JSON.parse(twoPagerStr);
        const mapped = {
          ...sampleNonprofitData,
          organizationName:
            state.organization.name || sampleNonprofitData.organizationName,
          mission:
            parsed.mission ||
            state.organization.mission ||
            sampleNonprofitData.mission,
          about:
            parsed.about ||
            state.organization.summary ||
            sampleNonprofitData.about,
          problem:
            parsed.problem ||
            state.organization.problem ||
            sampleNonprofitData.problem,
          impact: Array.isArray(parsed.impact)
            ? parsed.impact
            : sampleNonprofitData.impact,
          programs: Array.isArray(parsed.programs)
            ? parsed.programs
            : sampleNonprofitData.programs,
          fundingNeeds: Array.isArray(parsed.fundingNeeds)
            ? parsed.fundingNeeds
            : sampleNonprofitData.fundingNeeds,
          contact: parsed.contact || sampleNonprofitData.contact,
          branding: parsed.branding || sampleNonprofitData.branding,
        };
        console.log("[v0] mappedNonprofitFromTwoPager", mapped);
        setNonprofitData(mapped);
      } catch (e) {
        console.log("[v0] effectTwoPagerParseError", e);
      }
    }
  }, [
    state.outputs?.twoPager,
    state.organization.name,
    state.organization.mission,
    state.organization.summary,
    state.organization.problem,
  ]);

  const [keystoneData, setKeystoneData] = useState(() => {
    const initialData = (() => {
      if (state.outputs?.keystoneMessage) {
        return {
          story: state.outputs.keystoneMessage,
          wordCount: state.outputs.keystoneMessage.split(" ").length,
          sections: {
            problem:
              "Community challenges requiring strategic intervention and dedicated resources.",
            solution: `${state.organization.name}'s comprehensive approach addresses root causes through proven methodologies.`,
            vision:
              state.organization.mission ||
              "Creating lasting positive impact through dedicated service and excellence.",
          },
          themes: ["Community", "Impact", "Solutions"],
          callToAction: "Join us in making a difference.",
        };
      }
      return sampleKeystoneStory;
    })();
    console.log("[v0] initial keystoneData:", initialData);
    return initialData;
  });

  const [personasData, setPersonasData] = useState(() => {
    const initialData = (() => {
      if (state.outputs?.personas && Array.isArray(state.outputs.personas)) {
        return {
          personas: state.outputs.personas.map(
            (persona: any, index: number) => ({
              id: index + 1,
              name: persona.name || `Persona ${index + 1}`,
              title: persona.title || `Persona ${index + 1}`,
              description: persona.description || "",
              demographics: persona.demographics || "To be defined",
              motivations: persona.motivations || ["To be defined"],
              painPoints: persona.painPoints || ["To be defined"],
              goals: persona.goals || ["To be defined"],
              challenges: persona.challenges || ["To be defined"],
              relevant_context: persona.relevant_context || ["To be defined"],
              reasoning:
                persona.reasoning || "Generated based on organizational data.",
              communication: persona.communication || "Email, reports",
            })
          ),
          methodology:
            "Generated based on organizational analysis and industry best practices.",
          keyInsights: [],
        };
      }
      return samplePersonasData;
    })();
    console.log("[v0] initial personasData", initialData);
    return initialData;
  });

  const [showRegenerateConfirm, setShowRegenerateConfirm] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleDataChange = (newData: any) => {
    console.log("[v0] handleDataChange called with:", newData);
    console.log("[v0] current activeTab:", activeTab);

    if (activeTab === "nonprofit") {
      console.log("[v0] updating nonprofitData");
      setNonprofitData(newData);
    } else if (activeTab === "keystone") {
      console.log("[v0] updating keystoneData");
      setKeystoneData(newData);
    } else if (activeTab === "personas") {
      console.log("[v0] updating personasData");
      setPersonasData(newData);
    }
  };

  const handleRegenerateClick = () => {
    console.log("[v0] regenerate clicked for tab:", activeTab);
    setShowRegenerateConfirm(true);
  };

  const confirmRegenerate = async () => {
    console.log("[v0] confirming regenerate for tab:", activeTab);
    setShowRegenerateConfirm(false);
    setIsRegenerating(true);

    try {
      const requestBody = {
        organization: state.organization,
        voice: state.voice, // API expects voice tones here
        // contentType can be used later server-side if we want partial regeneration
        contentType: activeTab,
      };
      console.log("[v0] apiRequestBody", requestBody);

      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      console.log("[v0] API response status:", response.status);
      console.log("[v0] API response ok:", response.ok);

      if (response.ok) {
        const result = await response.json();
        console.log("[v0] apiResult", result);
        const data = result?.data || {};
        console.log("[v0] apiResult.data", data);

        if (activeTab === "nonprofit") {
          // The API returns the full payload with data.twoPager as a JSON string
          const twoPagerStr = data?.twoPager ?? "";
          console.log("[v0] regeneratedTwoPagerStr", twoPagerStr);
          try {
            const parsed = JSON.parse(twoPagerStr);
            const updated = {
              ...sampleNonprofitData,
              organizationName:
                state.organization.name || sampleNonprofitData.organizationName,
              mission: parsed.mission || nonprofitData.mission,
              about: parsed.about || nonprofitData.about,
              problem: parsed.problem || nonprofitData.problem,
              impact: Array.isArray(parsed.impact)
                ? parsed.impact
                : nonprofitData.impact,
              programs: Array.isArray(parsed.programs)
                ? parsed.programs
                : nonprofitData.programs,
              fundingNeeds: Array.isArray(parsed.fundingNeeds)
                ? parsed.fundingNeeds
                : nonprofitData.fundingNeeds,
              contact: parsed.contact || nonprofitData.contact,
              branding: parsed.branding || nonprofitData.branding,
            };
            console.log("[v0] updatedNonprofitDataFromRegenerate", updated);
            setNonprofitData(updated);
          } catch (e) {
            console.log("[v0] regenerateTwoPagerParseError", e);
          }
        } else if (activeTab === "keystone") {
          const storyTextRaw = data?.keystoneMessage ?? result?.keystoneMessage ?? "";
          const storyText = typeof storyTextRaw === "string" ? storyTextRaw : "";
          const mappedKeystone = {
            story: storyText,
            wordCount: storyText.split(" ").length,
            sections: {
              problem:
                "Community challenges requiring strategic intervention and dedicated resources.",
              solution: `${state.organization.name}'s comprehensive approach addresses root causes through proven methodologies.`,
              vision:
                state.organization.mission ||
                "Creating lasting positive impact through dedicated service and excellence.",
            },
            themes: ["Community", "Impact", "Solutions"],
            callToAction: "Join us in making a difference.",
          };
          console.log("[v0] mappedKeystoneFromRegenerate", mappedKeystone);
          setKeystoneData(mappedKeystone);
        } else if (activeTab === "personas") {
          const newPersonasData = data?.personas ?? result?.personas ?? result;
          console.log("[v0] newPersonasData", newPersonasData);
          setPersonasData(newPersonasData);
        }

        // Persist outputs with the expected shapes
        if (activeTab === "nonprofit") {
          const newOutputs = { ...state.outputs, twoPager: data?.twoPager ?? "" };
          console.log("[v0] newOutputs", newOutputs);
          dispatch({ type: "SET_OUTPUTS", payload: newOutputs });
        } else if (activeTab === "keystone") {
          const newOutputs = { ...state.outputs, keystoneMessage: data?.keystoneMessage ?? "" };
          console.log("[v0] newOutputs", newOutputs);
          dispatch({ type: "SET_OUTPUTS", payload: newOutputs });
        } else if (activeTab === "personas") {
          const newOutputs = { ...state.outputs, personas: data?.personas ?? [] };
          console.log("[v0] newOutputs", newOutputs);
          dispatch({ type: "SET_OUTPUTS", payload: newOutputs });
        }
      } else {
        console.log(
          "[v0] API response not ok, response text:",
          await response.text()
        );
      }
    } catch (error) {
      console.error("[v0] Error regenerating content:", error);
    } finally {
      console.log("[v0] regeneration complete");
      setIsRegenerating(false);
    }
  };

  const handleDownload = () => {
    const currentData =
      activeTab === "nonprofit"
        ? nonprofitData
        : activeTab === "keystone"
        ? keystoneData
        : personasData;

    console.log("[v0] downloading data for tab:", activeTab);
    console.log("[v0] download data:", currentData);

    const dataStr = JSON.stringify(currentData, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeTab}-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleContinue = () => {
    console.log("[v0] continue clicked, completing outputs step");
    dispatch({ type: "SET_STEP", payload: state.currentStep + 1 });
  };

  const handleTabChange = (tabId: OutputType) => {
    console.log("[v0] changing tab from", activeTab, "to", tabId);
    setActiveTab(tabId);
  };

  const tabs = [
    { id: "nonprofit" as OutputType, label: "Nonprofit Overview", icon: "🏢" },
    { id: "keystone" as OutputType, label: "Keystone Story", icon: "📖" },
    { id: "personas" as OutputType, label: "Target Personas", icon: "👥" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <StepGuidance
          title="Review Your Generated Content"
          description="Your personalized content is ready! Review, edit, and download your materials."
          tips={[
            "Click on any section to edit the content",
            "Use the regenerate button to create new versions",
            "Download your content for use in presentations and proposals",
          ]}
        />

        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl font-bold">
                Generated Content
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </CardHeader>

          <CardContent className={`${isExpanded ? "min-h-[80vh]" : ""}`}>
            {/* Content Area */}
            <div className="bg-white rounded-lg border">
              {activeTab === "nonprofit" && (
                <NonprofitCanvas
                  data={nonprofitData}
                  organizationName={state.organization.name || ""}
                  organizationMission={state.organization.mission || ""}
                  onDataChange={handleDataChange}
                />
              )}
              {activeTab === "keystone" && (
                <KeystoneCanvas
                  data={keystoneData}
                  onDataChange={handleDataChange}
                />
              )}
              {activeTab === "personas" && (
                <PersonasCanvas
                  data={personasData}
                  onDataChange={handleDataChange}
                  organizationData={{
                    name: state.organization.name || "",
                    summary: state.organization.summary || "",
                    mission: state.organization.mission || "",
                    problem: state.organization.problem || "",
                    impact: state.organization.impact || "",
                    website: state.organization.website || "",
                  }}
                />
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t">
              <div className="flex items-center gap-3">
                <Button
                  onClick={handleRegenerateClick}
                  variant="outline"
                  disabled={isRegenerating}
                  className="hover:text-white hover:border-transparent bg-transparent"
                  style={{ transition: "all 0.2s ease-in-out" }}
                  onMouseEnter={(e) => {
                    if (!isRegenerating) {
                      e.currentTarget.style.background =
                        "linear-gradient(135deg, #2e0eb2 0%, #14006b 100%)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isRegenerating) {
                      e.currentTarget.style.background = "";
                    }
                  }}
                >
                  <RefreshCw
                    className={`h-4 w-4 mr-2 ${
                      isRegenerating ? "animate-spin" : ""
                    }`}
                  />
                  {isRegenerating ? "Regenerating..." : "Regenerate Content"}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleDownload}
                  className="hover:text-white hover:border-transparent bg-transparent"
                  style={{ transition: "all 0.2s ease-in-out" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      "linear-gradient(135deg, #2e0eb2 0%, #14006b 100%)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "";
                  }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>

              <div className="w-full max-w-md">
                <Button
                  onClick={handleContinue}
                  className="w-full text-white px-8 py-3 h-12"
                  style={{
                    background:
                      "linear-gradient(135deg, #2e0eb2 0%, #14006b 100%)",
                  }}
                >
                  Go to BRIDGE AI Dashboard
                  <Globe className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog
        open={showRegenerateConfirm}
        onOpenChange={setShowRegenerateConfirm}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Regenerate Content?</DialogTitle>
            <DialogDescription>
              Are you sure you want to regenerate the{" "}
              {activeTab === "nonprofit"
                ? "Nonprofit Overview"
                : activeTab === "keystone"
                ? "Keystone Story"
                : "Target Personas"}
              ? This will replace the current content with newly generated
              content based on your organization data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowRegenerateConfirm(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={confirmRegenerate}
              className="text-white"
              style={{
                background: "linear-gradient(135deg, #2e0eb2 0%, #14006b 100%)",
              }}
            >
              Yes, Regenerate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
