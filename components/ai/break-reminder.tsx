'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Clock, Play, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'

export default function BreakReminder() {
  const [breakTaken, setBreakTaken] = useState(false)
  const sitDuration = 50
  const recommendedBreak = 2
  const nextReminder = new Date(Date.now() + 10 * 60000)

  const handleBreakTaken = () => {
    setBreakTaken(true)
    setTimeout(() => setBreakTaken(false), 3000)
  }

  return (
    <Card className={`p-7 border-border/60 transition-all ${
      breakTaken
        ? 'bg-gradient-to-br from-green-50/50 to-emerald-50/50 border-secondary/30'
        : 'bg-gradient-to-br from-amber-50/40 to-orange-50/40 border-amber-300/30'
    }`}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Break Time</h3>
          <Clock className={`w-6 h-6 ${breakTaken ? 'text-secondary' : 'text-orange-500'}`} />
        </div>

        {breakTaken ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-secondary/10 rounded-xl border border-secondary/30">
              <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Great work!</p>
                <p className="text-sm text-muted-foreground">Your break streak is growing</p>
              </div>
            </div>
            <Button onClick={() => setBreakTaken(false)} className="w-full" variant="outline">
              Got it
            </Button>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              <div className="p-4 bg-white rounded-xl border border-amber-200/50">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground text-sm">You've been sitting for {sitDuration} minutes</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Time for a {recommendedBreak}-minute stretch break to stay healthy
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-muted/40 rounded-lg text-center">
                  <p className="text-xs text-muted-foreground mb-1">Sitting Duration</p>
                  <p className="text-xl font-bold text-foreground">{sitDuration}m</p>
                </div>
                <div className="p-3 bg-secondary/10 rounded-lg text-center">
                  <p className="text-xs text-muted-foreground mb-1">Recommended Break</p>
                  <p className="text-xl font-bold text-secondary">{recommendedBreak}m</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-foreground uppercase tracking-wide">Suggested Stretches:</p>
                <div className="space-y-2">
                  <div className="text-xs p-2 bg-white rounded-lg border border-border/40 flex items-center gap-2">
                    <Play className="w-3 h-3 text-primary flex-shrink-0" />
                    <span>Neck Stretch - 30 seconds</span>
                  </div>
                  <div className="text-xs p-2 bg-white rounded-lg border border-border/40 flex items-center gap-2">
                    <Play className="w-3 h-3 text-primary flex-shrink-0" />
                    <span>Shoulder Rolls - 10 reps</span>
                  </div>
                  <div className="text-xs p-2 bg-white rounded-lg border border-border/40 flex items-center gap-2">
                    <Play className="w-3 h-3 text-primary flex-shrink-0" />
                    <span>Walk around - 1 minute</span>
                  </div>
                </div>
              </div>
            </div>

            <Button onClick={handleBreakTaken} className="w-full bg-orange-500 hover:bg-orange-600">
              I'm Taking a Break
            </Button>
          </>
        )}
      </div>
    </Card>
  )
}
