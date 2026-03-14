'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lightbulb, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react'
import { mockCoachSuggestions } from '@/lib/mock-data'

export default function HealthCoach() {
  const suggestions = mockCoachSuggestions

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-destructive/30 bg-destructive/8'
      case 'medium':
        return 'border-amber-300/30 bg-amber-50/40'
      default:
        return 'border-blue-300/30 bg-blue-50/40'
    }
  }

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-destructive/20 text-destructive'
      case 'medium':
        return 'bg-amber-200/40 text-amber-900'
      default:
        return 'bg-blue-200/40 text-blue-900'
    }
  }

  return (
    <Card className="p-7 border-border/60 bg-gradient-to-br from-blue-50/30 to-purple-50/30">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">AI Health Coach</h3>
              <p className="text-xs text-muted-foreground">Real-time posture guidance</p>
            </div>
          </div>
          <MessageSquare className="w-5 h-5 text-primary" />
        </div>

        <div className="space-y-3">
          {suggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className={`p-4 rounded-xl border transition-all ${getPriorityColor(suggestion.priority)}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <AlertCircle className={`w-5 h-5 ${
                    suggestion.priority === 'high'
                      ? 'text-destructive'
                      : suggestion.priority === 'medium'
                      ? 'text-amber-600'
                      : 'text-blue-600'
                  }`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="font-semibold text-foreground text-sm">{suggestion.message}</p>
                    <span className={`px-2.5 py-0.5 text-xs rounded-full font-semibold flex-shrink-0 ${getPriorityBadgeColor(suggestion.priority)}`}>
                      {suggestion.priority}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                    {suggestion.details}
                  </p>
                  {suggestion.actionable && (
                    <Button
                      size="sm"
                      className="text-xs h-7 px-2"
                      variant="outline"
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Apply Fix
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center p-3 bg-muted/40 rounded-lg">
          Follow these suggestions to improve your posture and prevent discomfort.
        </p>
      </div>
    </Card>
  )
}
