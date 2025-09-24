"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Edit3, CheckCircle, X, BookOpen } from "lucide-react"

interface KeystoneStory {
  story: string
  wordCount: number
  sections: {
    problem: string
    solution: string
    vision: string
  }
  themes: string[]
  callToAction: string
}

interface KeystoneCanvasProps {
  data: KeystoneStory
  onDataChange: (data: KeystoneStory) => void
}

export function KeystoneCanvas({ data, onDataChange }: KeystoneCanvasProps) {
  const [editingField, setEditingField] = useState<string | null>(null)
  const [tempValue, setTempValue] = useState("")

  const handleEdit = (field: string, currentValue: string) => {
    setEditingField(field)
    setTempValue(currentValue)
  }

  const handleSave = (field: string) => {
    const updatedData = { ...data }
    if (field === "story") {
      updatedData.story = tempValue
      updatedData.wordCount = tempValue.split(" ").length
    } else if (field.includes(".")) {
      const [parent, child] = field.split(".")
      ;(updatedData as any)[parent][child] = tempValue
    } else {
      ;(updatedData as any)[field] = tempValue
    }
    onDataChange(updatedData)
    setEditingField(null)
    setTempValue("")
  }

  const handleCancel = () => {
    setEditingField(null)
    setTempValue("")
  }

  return (
    <div className="space-y-6 p-6">
      {/* Main Story */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Keystone Story ({(data?.wordCount ?? 0)} words)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {editingField === "story" ? (
            <div className="space-y-2">
              <Textarea
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                className="min-h-[200px]"
                placeholder="Write your keystone story here..."
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={() => handleSave("story")}>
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
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{data?.story ?? ""}</p>
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => handleEdit("story", data?.story ?? "")}
              >
                <Edit3 className="h-4 w-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Story Sections */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Problem</CardTitle>
          </CardHeader>
          <CardContent>
            {editingField === "sections.problem" ? (
              <div className="space-y-2">
                <Textarea value={tempValue} onChange={(e) => setTempValue(e.target.value)} className="min-h-[80px]" />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleSave("sections.problem")}>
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
                <p className="text-sm text-gray-600">{data?.sections?.problem ?? ""}</p>
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleEdit("sections.problem", data?.sections?.problem ?? "")}
                >
                  <Edit3 className="h-3 w-3" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Solution</CardTitle>
          </CardHeader>
          <CardContent>
            {editingField === "sections.solution" ? (
              <div className="space-y-2">
                <Textarea value={tempValue} onChange={(e) => setTempValue(e.target.value)} className="min-h-[80px]" />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleSave("sections.solution")}>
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
                <p className="text-sm text-gray-600">{data?.sections?.solution ?? ""}</p>
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleEdit("sections.solution", data?.sections?.solution ?? "")}
                >
                  <Edit3 className="h-3 w-3" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Vision</CardTitle>
          </CardHeader>
          <CardContent>
            {editingField === "sections.vision" ? (
              <div className="space-y-2">
                <Textarea value={tempValue} onChange={(e) => setTempValue(e.target.value)} className="min-h-[80px]" />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleSave("sections.vision")}>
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
                <p className="text-sm text-gray-600">{data?.sections?.vision ?? ""}</p>
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleEdit("sections.vision", data?.sections?.vision ?? "")}
                >
                  <Edit3 className="h-3 w-3" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Themes and Call to Action */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Key Themes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {(data?.themes ?? []).map((theme, index) => (
                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                  {theme}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Call to Action</CardTitle>
          </CardHeader>
          <CardContent>
            {editingField === "callToAction" ? (
              <div className="space-y-2">
                <Textarea value={tempValue} onChange={(e) => setTempValue(e.target.value)} className="min-h-[60px]" />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleSave("callToAction")}>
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
                <p className="text-sm text-gray-600">{data?.callToAction ?? ""}</p>
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => handleEdit("callToAction", data?.callToAction ?? "")}
                >
                  <Edit3 className="h-3 w-3" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
