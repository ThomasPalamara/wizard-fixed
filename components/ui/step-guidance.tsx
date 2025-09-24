import { Card, CardContent } from "@/components/ui/card"
import { Info, CheckCircle2 } from "lucide-react"

interface StepGuidanceProps {
  title: string
  description: string
  timeEstimate?: string
  tips?: string[]
  nextStepPreview?: string
  className?: string
}

export function StepGuidance({
  title,
  description,
  timeEstimate,
  tips = [],
  nextStepPreview,
  className = "",
}: StepGuidanceProps) {
  return (
    <Card className={`border-purple-100 bg-purple-50/30 ${className}`}>
      <CardContent className="p-4 space-y-3">
        <div className="space-y-3">
          <div className="flex items-start space-x-2">
            <Info className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
            <div className="space-y-2 flex-1">
              <h3 className="font-semibold text-base text-purple-900">{title}</h3>
              <p className="text-sm text-purple-700 leading-relaxed">{description}</p>
            </div>
          </div>

          {tips.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-purple-800">💡 Tips:</p>
              <ul className="space-y-1">
                {tips.map((tip, index) => (
                  <li key={index} className="text-sm text-purple-700 flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {nextStepPreview && (
            <div className="pt-2 border-t border-purple-200">
              <p className="text-sm text-purple-700">
                <span className="font-bold text-base text-purple-900 bg-purple-100 px-2 py-1 rounded-md mr-2">
                  Next:
                </span>
                {nextStepPreview}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
