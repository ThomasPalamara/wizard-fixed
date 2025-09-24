"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StepGuidance } from "@/components/ui/step-guidance"
import { Upload, FileText, X } from "lucide-react"
import { useWizard } from "../wizard-provider"
import { BackButton } from "@/components/ui/back-button"

export function UploadStep() {
  const { state, dispatch } = useWizard()
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>(state.uploads)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files)
      const validFiles = files.filter((file) => {
        const validTypes = [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "application/vnd.ms-powerpoint",
          "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "text/plain",
        ]
        return validTypes.includes(file.type)
      })
      setUploadedFiles((prev) => [...prev, ...validFiles])
    }
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      setUploadedFiles((prev) => [...prev, ...files])
    }
  }

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleContinue = () => {
    dispatch({ type: "SET_UPLOADS", payload: uploadedFiles })
    dispatch({ type: "SET_STEP", payload: 9 })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  return (
    <div className="flex gap-6 w-full max-w-5xl mx-auto">
      {/* Left Guidance Sidebar */}
      <div className="w-80 flex-shrink-0">
        <StepGuidance
          title="Enrich Your Content with Documents"
          description="Upload supporting documents to provide additional context and depth to your generated content. This step is optional but highly recommended for more authentic and detailed outputs."
          timeEstimate="2-3 minutes"
          tips={[
            "Annual reports and impact reports provide comprehensive organizational context",
            "Marketing materials help capture your current messaging and tone",
            "Strategic plans and case studies add depth to your story",
            "All documents are processed securely and used only for content generation",
          ]}
          nextStepPreview="Define your brand voice and communication style"
        />
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="space-y-4">
          <div className="flex justify-start">
            <BackButton />
          </div>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold">Upload Documents (Optional)</CardTitle>
              <CardDescription className="space-y-2">
                <div>
                  Upload any relevant documents to enrich your content generation and make your outputs more authentic
                  and detailed.
                </div>
                <div className="bg-gray-100 border border-gray-300 rounded-lg p-4 mt-4">
                  <div className="text-sm font-medium text-black mb-2">
                    <strong>Helpful documents include:</strong>
                  </div>
                  <div className="text-sm text-black mb-2">
                    Annual reports • Impact reports • Blog posts • Marketing materials • Strategic plans • Case studies
                    • White papers • Grant applications
                  </div>
                  <div className="text-xs text-gray-700">We support PDF, Word, PowerPoint, and text files.</div>
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div
                className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive ? "border-secondary bg-secondary/10" : "border-border"
                }`}
                style={{
                  background: dragActive
                    ? undefined
                    : `
                    linear-gradient(white, white) padding-box,
                    linear-gradient(135deg, rgba(172, 58, 194, 0.1), rgba(195, 100, 218, 0.1)) border-box
                  `,
                  border: dragActive ? undefined : "2px dashed transparent",
                }}
                onMouseEnter={(e) => {
                  if (!dragActive) {
                    e.currentTarget.style.background = `
                      linear-gradient(white, white) padding-box,
                      linear-gradient(135deg, rgba(172, 58, 194, 0.1), rgba(195, 100, 218, 0.1)) border-box
                    `
                    e.currentTarget.style.border = "2px dashed transparent"
                  }
                }}
                onMouseLeave={(e) => {
                  if (!dragActive) {
                    e.currentTarget.style.background = ""
                    e.currentTarget.style.border = ""
                  }
                }}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
                  onChange={handleFileInput}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">Drop files here or click to browse</p>
                <p className="text-sm text-muted-foreground">
                  Supported formats: PDF, Word (.doc, .docx), PowerPoint (.ppt, .pptx), Text (.txt)
                </p>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-medium">Uploaded Files ({uploadedFiles.length})</h3>
                  <div className="space-y-2">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-sm">{file.name}</p>
                            <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => removeFile(index)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col space-y-3">
                <Button
                  onClick={handleContinue}
                  className="h-12 hover:shadow-lg hover:shadow-purple-500/25 hover:-translate-y-0.5 transition-all duration-300"
                  style={{
                    backgroundColor: "#2e0eb2",
                    color: "white",
                    border: "none",
                  }}
                >
                  {uploadedFiles.length > 0 ? `Continue with ${uploadedFiles.length} files` : "Continue without files"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
