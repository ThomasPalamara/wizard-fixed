"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Edit3, CheckCircle, X } from "lucide-react";
import { getSectionConfig } from "@/lib/section-config";

interface NonprofitData {
  organizationName: string;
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

interface NonprofitCanvasProps {
  data: NonprofitData;
  organizationName: string;
  organizationMission: string;
  onDataChange: (data: NonprofitData) => void;
}

export function NonprofitCanvas({
  data,
  organizationName,
  organizationMission,
  onDataChange,
}: NonprofitCanvasProps) {
  const [editingField, setEditingField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentPage, setCurrentPage] = useState<1 | 2>(1);

  const sectionConfig = getSectionConfig(organizationName);

  const handleEdit = (field: string, currentValue: string) => {
    setEditingField(field);
    setTempValue(currentValue);
  };

  const handleSave = (field: string) => {
    const updatedData = { ...data };
    if (field.includes(".")) {
      const [parent, child] = field.split(".");
      (updatedData as any)[parent][child] = tempValue;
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

  const handleAddImpact = () => {
    const updatedData = {
      ...data,
      impact: [...data.impact, "New impact item"],
    };
    onDataChange(updatedData);
  };

  const handleRemoveImpact = (index: number) => {
    const updatedData = {
      ...data,
      impact: data.impact.filter((_, i) => i !== index),
    };
    onDataChange(updatedData);
  };

  return (
    <div
      className={`transition-all duration-300 ${
        isExpanded
          ? "fixed inset-4 z-50 bg-white rounded-lg shadow-2xl overflow-auto"
          : ""
      }`}
    >
      <div className="space-y-6 p-6">
        {currentPage === 1 && (
          <>
            {/* Mission Section */}
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-lg font-semibold mb-2">
                {sectionConfig.mission.title}
              </h3>
              {editingField === "mission" ? (
                <div className="space-y-2">
                  <Textarea
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    className="min-h-[100px]"
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleSave("mission")}>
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
                  <p className="text-gray-700 leading-relaxed">
                    {data.mission}
                  </p>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleEdit("mission", data.mission)}
                  >
                    <Edit3 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            {/* About Section */}
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-lg font-semibold mb-2">
                {sectionConfig.about.title}
              </h3>
              {editingField === "about" ? (
                <div className="space-y-2">
                  <Textarea
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    className="min-h-[120px]"
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleSave("about")}>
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
                  <p className="text-gray-700 leading-relaxed">{data.about}</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleEdit("about", data.about)}
                  >
                    <Edit3 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            <div className="border-l-4 border-red-500 pl-4">
              <h3 className="text-lg font-semibold mb-2">
                {sectionConfig.problem.title}
              </h3>
              {editingField === "problem" ? (
                <div className="space-y-2">
                  <Textarea
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    className="min-h-[120px]"
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleSave("problem")}>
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
                  <p className="text-gray-700 leading-relaxed">
                    {data.problem}
                  </p>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleEdit("problem", data.problem)}
                  >
                    <Edit3 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            {/* Impact Section */}
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-lg font-semibold mb-2">
                {sectionConfig.impact.title}
              </h3>
              <div className="space-y-3">
                {data.impact.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 group">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    {editingField === `impact-${index}` ? (
                      <div className="flex-1 space-y-2">
                        <Textarea
                          value={tempValue}
                          onChange={(e) => setTempValue(e.target.value)}
                          className="min-h-[60px]"
                        />
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleSave(`impact-${index}`)}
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
                      <div className="flex-1 relative">
                        <p className="text-gray-700 leading-relaxed">{item}</p>
                        <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEdit(`impact-${index}`, item)}
                          >
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleRemoveImpact(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleAddImpact}
                  className="mt-2 bg-transparent"
                >
                  Add Impact Item
                </Button>
              </div>
            </div>
          </>
        )}

        {currentPage === 2 && (
          <>
            {/* Problem Section */}

            {/* Programs Section */}
            {Array.isArray(data.programs) && data.programs.length > 0 && (
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-lg font-semibold mb-2">Programs</h3>
                <ul className="list-disc pl-6 space-y-2">
                  {data.programs.map((prog, idx) => (
                    <li key={idx} className="text-gray-700 leading-relaxed">
                      {prog}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Funding Needs Section */}
            {Array.isArray(data.fundingNeeds) &&
              data.fundingNeeds.length > 0 && (
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="text-lg font-semibold mb-2">Funding Needs</h3>
                  <div className="space-y-3">
                    {data.fundingNeeds.map((fn, idx) => (
                      <div key={idx} className="border rounded-md p-3">
                        <p className="font-medium">{fn.title}</p>
                        <p className="text-sm text-muted-foreground">
                          Amount: {fn.amount}
                        </p>
                        <p className="text-gray-700 leading-relaxed mt-1">
                          {fn.impact}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* Contact Section */}
            <div className="border-l-4 border-gray-400 pl-4">
              <h3 className="text-lg font-semibold mb-2">Contact</h3>
              <div className="grid sm:grid-cols-2 gap-3 text-gray-700">
                <div>
                  <p className="text-sm text-muted-foreground">Website</p>
                  <p className="break-all">
                    {data.contact?.website || "Not available"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="break-all">
                    {data.contact?.email || "Not available"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p>{data.contact?.phone || "Not available"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p>{data.contact?.address || "Not available"}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-sm text-muted-foreground">Social</p>
                  <div className="flex flex-wrap gap-3 text-sm">
                    <span>
                      Facebook:{" "}
                      {data.contact?.social?.facebook || "Not available"}
                    </span>
                    <span>
                      Twitter:{" "}
                      {data.contact?.social?.twitter || "Not available"}
                    </span>
                    <span>
                      LinkedIn:{" "}
                      {data.contact?.social?.linkedin || "Not available"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Branding Section */}
            <div className="border-l-4 border-teal-500 pl-4">
              <h3 className="text-lg font-semibold mb-2">Branding</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Logo</p>
                  {data.branding?.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={data.branding.logoUrl}
                      alt="Logo"
                      className="h-10"
                    />
                  ) : (
                    <p className="text-gray-700">Not available</p>
                  )}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Colors</p>
                  <div className="flex items-center gap-2">
                    {(data.branding?.colors || []).map((c, idx) => (
                      <div key={idx} className="flex items-center gap-1">
                        <span
                          className="w-5 h-5 rounded-full border"
                          style={{ backgroundColor: c }}
                        />
                        <span className="text-xs">{c}</span>
                      </div>
                    ))}
                    {(!data.branding ||
                      !data.branding.colors ||
                      data.branding.colors.length === 0) && (
                      <p className="text-gray-700">Not available</p>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Fonts</p>
                  <div className="flex flex-wrap gap-2">
                    {(data.branding?.fonts || []).map((f, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded border text-xs bg-gray-50"
                      >
                        {f}
                      </span>
                    ))}
                    {(!data.branding ||
                      !data.branding.fonts ||
                      data.branding.fonts.length === 0) && (
                      <p className="text-gray-700">Not available</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Footer with Pagination */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => {
                const nextPage = 1 as 1 | 2;
                console.log("currentPage", nextPage);
                setCurrentPage(1);
              }}
              className="bg-transparent"
            >
              ‹ Page 1
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 2}
              onClick={() => {
                const nextPage = 2 as 1 | 2;
                console.log("currentPage", nextPage);
                setCurrentPage(2);
              }}
              className="bg-transparent"
            >
              Page 2 ›
            </Button>
          </div>
          <div className="text-xs text-muted-foreground hidden sm:flex items-center gap-4">
            <span>Generated by Bridge AI Onboarding Wizard</span>
            <span>Confidential</span>
            <span>Page {currentPage} of 2</span>
          </div>
          <div className="sm:hidden text-xs text-muted-foreground">
            Page {currentPage} / 2
          </div>
        </div>
      </div>
    </div>
  );
}
