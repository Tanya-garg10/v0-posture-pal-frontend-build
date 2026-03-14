import { Card } from '@/components/ui/card'
import { mockDetectedIssues } from '@/lib/mock-data'
import { AlertCircle, Lightbulb } from 'lucide-react'

export default function DetectedIssues() {
  const severityColors = {
    low: 'bg-blue-50 border-blue-200',
    medium: 'bg-amber-50 border-amber-200',
    high: 'bg-red-50 border-red-200',
  }

  const severityIcons = {
    low: 'text-blue-600',
    medium: 'text-amber-600',
    high: 'text-red-600',
  }

  return (
    <Card className="p-4">
      <h3 className="font-semibold text-foreground mb-3">Detected Issues</h3>

      <div className="space-y-2">
        {mockDetectedIssues.map((issue, idx) => (
          <div key={idx} className={`p-3 border rounded-lg ${severityColors[issue.severity as keyof typeof severityColors]}`}>
            <div className="flex items-start gap-2">
              <AlertCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${severityIcons[issue.severity as keyof typeof severityIcons]}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{issue.issue}</p>
                <div className="flex items-start gap-1 mt-1">
                  <Lightbulb className="w-3 h-3 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground">{issue.fix}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
