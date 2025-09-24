"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Edit3,
  CheckCircle,
  X,
  Users,
  Plus,
  Sparkles,
  Loader2,
} from "lucide-react";

interface Persona {
  id: number;
  title: string;
  description: string;
  demographics: string;
  goals: string[];
  challenges: string[];
  motivations: string[];
  relevant_context: string[];
  painPoints?: string;
  reasoning: string;
  communication: string;
  name: string;
}

interface PersonasData {
  personas: Persona[];
  methodology?: string;
  keyInsights?: string[];
}

interface PersonasCanvasProps {
  data: PersonasData;
  onDataChange: (data: PersonasData) => void;
  organizationData?: {
    name: string;
    summary?: string;
    mission?: string;
    problem?: string;
    impact?: string;
    website?: string;
  };
}

export function PersonasCanvas({
  data,
  onDataChange,
  organizationData,
}: PersonasCanvasProps) {
  const [editingField, setEditingField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  console.log("[v0] PersonasCanvas rendered with data:", data);
  console.log("[v0] PersonasCanvas organizationData:", organizationData);

  const handleEdit = (field: string, currentValue: string) => {
    setEditingField(field);
    setTempValue(currentValue);
  };

  const handleSave = (field: string) => {
    const updatedData = { ...data };

    if (field.startsWith("persona-")) {
      const [, personaIndex, personaField] = field.split("-");
      const index = Number.parseInt(personaIndex);
      const updatedPersonas = [...updatedData.personas];

      if (
        personaField === "goals" ||
        personaField === "challenges" ||
        personaField === "motivations" ||
        personaField === "relevant_context"
      ) {
        updatedPersonas[index] = {
          ...updatedPersonas[index],
          [personaField]: tempValue.split("\n").filter((item) => item.trim()),
        };
      } else {
        updatedPersonas[index] = {
          ...updatedPersonas[index],
          [personaField]: tempValue,
        };
      }

      updatedData.personas = updatedPersonas;
    } else {
      (updatedData as any)[field] = tempValue;
    }

    onDataChange(updatedData);
    setEditingField(null);
    setTempValue("");
  };

  const handleCancel = () => {
    setEditingField(null);
    setTempValue("");
  };

  const generatePersonas = async () => {
    if (!organizationData) {
      console.log("[v0] No organization data available for persona generation");
      return;
    }

    setIsGenerating(true);
    console.log(
      "[v0] Starting persona generation with organization data:",
      organizationData
    );

    try {
      const response = await fetch("/api/generate-personas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          organization: organizationData,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("[v0] Persona generation result:", result);

      if (result.success && result.data.personas) {
        // Transform the API response to match our component structure
        const transformedPersonas = result.data.personas.map(
          (item: any, index: number) => ({
            id: index + 1,
            title: item.persona.name || `Persona ${index + 1}`,
            name: item.persona.name || `Persona ${index + 1}`,
            description:
              typeof item.persona.demographics === "string"
                ? item.persona.demographics
                : JSON.stringify(item.persona.demographics),
            demographics:
              typeof item.persona.demographics === "string"
                ? item.persona.demographics
                : JSON.stringify(item.persona.demographics),
            goals: Array.isArray(item.persona.goals)
              ? item.persona.goals
              : [item.persona.goals],
            challenges: Array.isArray(item.persona.challenges)
              ? item.persona.challenges
              : [item.persona.challenges],
            motivations: Array.isArray(item.persona.motivations)
              ? item.persona.motivations
              : [item.persona.motivations],
            relevant_context: Array.isArray(item.persona.relevant_context)
              ? item.persona.relevant_context
              : [item.persona.relevant_context],
            reasoning:
              item.reasoning || "Generated based on organizational data",
            communication: "Email, reports, meetings",
          })
        );

        const updatedData = {
          ...data,
          personas: transformedPersonas,
        };

        console.log("[v0] Transformed personas data:", updatedData);
        onDataChange(updatedData);
      }
    } catch (error) {
      console.error("[v0] Error generating personas:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const addPersona = () => {
    const newPersona: Persona = {
      id: data.personas.length + 1,
      title: "New Persona",
      description: "Description for new persona",
      demographics: "To be defined",
      goals: ["To be defined"],
      challenges: ["To be defined"],
      motivations: ["To be defined"],
      relevant_context: ["To be defined"],
      reasoning: "Generated based on organizational data",
      communication: "Email, reports",
      name: `Persona ${data.personas.length + 1}`,
    };

    const updatedData = {
      ...data,
      personas: [...data.personas, newPersona],
    };
    onDataChange(updatedData);
  };

  const removePersona = (index: number) => {
    const updatedData = {
      ...data,
      personas: data.personas.filter((_, i) => i !== index),
    };
    onDataChange(updatedData);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Methodology */}
      {data.methodology && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Methodology</CardTitle>
          </CardHeader>
          <CardContent>
            {editingField === "methodology" ? (
              <div className="space-y-2">
                <Textarea
                  value={tempValue}
                  onChange={(e) => setTempValue(e.target.value)}
                  className="min-h-[80px]"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleSave("methodology")}>
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="group relative">
                <p className="text-sm text-gray-600">{data.methodology}</p>
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleEdit("methodology", data.methodology)}
                >
                  <Edit3 className="h-3 w-3" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Personas */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Users className="h-5 w-5" />
            Target Personas ({data.personas.length})
          </h3>
          <div className="flex gap-2">
            {organizationData && (
              <Button
                size="sm"
                onClick={generatePersonas}
                disabled={isGenerating}
                className="btn-gradient text-white"
              >
                {isGenerating ? (
                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4 mr-1" />
                )}
                {isGenerating ? "Generating..." : "Generate Personas"}
              </Button>
            )}
            <Button size="sm" onClick={addPersona} variant="outline">
              <Plus className="h-4 w-4 mr-1" />
              Add Persona
            </Button>
          </div>
        </div>

        {data.personas.map((persona, index) => (
          <Card key={persona.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{persona.title}</CardTitle>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => removePersona(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {persona.reasoning &&
                persona.reasoning !==
                  "Generated based on organizational data" && (
                  <div>
                    <h4 className="text-sm font-medium mb-1">Reasoning</h4>
                    <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">
                      {persona.reasoning}
                    </p>
                  </div>
                )}

              {/* Description */}
              <div>
                <h4 className="text-sm font-medium mb-1">Description</h4>
                {editingField === `persona-${index}-description` ? (
                  <div className="space-y-2">
                    <Textarea
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      className="min-h-[60px]"
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() =>
                          handleSave(`persona-${index}-description`)
                        }
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleCancel}
                      >
                        <X className="h-4 w-4 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="group relative">
                    <p className="text-sm text-gray-600">
                      {persona.description}
                    </p>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() =>
                        handleEdit(
                          `persona-${index}-description`,
                          persona.description
                        )
                      }
                    >
                      <Edit3 className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Demographics */}
              <div>
                <h4 className="text-sm font-medium mb-1">Demographics</h4>
                {editingField === `persona-${index}-demographics` ? (
                  <div className="space-y-2">
                    <Input
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() =>
                          handleSave(`persona-${index}-demographics`)
                        }
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleCancel}
                      >
                        <X className="h-4 w-4 mr-1" />
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="group relative">
                    <p className="text-sm text-gray-600">
                      {persona.demographics}
                    </p>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() =>
                        handleEdit(
                          `persona-${index}-demographics`,
                          persona.demographics
                        )
                      }
                    >
                      <Edit3 className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Goals, Challenges, Motivations */}
              {["goals", "challenges", "motivations", "relevant_context"].map(
                (field) => (
                  <div key={field}>
                    <h4 className="text-sm font-medium mb-1 capitalize">
                      {field.replace("_", " ")}
                    </h4>
                    {editingField === `persona-${index}-${field}` ? (
                      <div className="space-y-2">
                        <Textarea
                          value={tempValue}
                          onChange={(e) => setTempValue(e.target.value)}
                          placeholder="Enter each item on a new line"
                          className="min-h-[80px]"
                        />
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() =>
                              handleSave(`persona-${index}-${field}`)
                            }
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={handleCancel}
                          >
                            <X className="h-4 w-4 mr-1" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="group relative">
                        <ul className="text-sm text-gray-600 space-y-1">
                          {(persona as any)[field].map(
                            (item: string, itemIndex: number) => (
                              <li
                                key={itemIndex}
                                className="flex items-start gap-2"
                              >
                                <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                                {item}
                              </li>
                            )
                          )}
                        </ul>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() =>
                            handleEdit(
                              `persona-${index}-${field}`,
                              (persona as any)[field].join("\n")
                            )
                          }
                        >
                          <Edit3 className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                )
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
