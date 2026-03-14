import { Card } from '@/components/ui/card'
import { mockLiveMetrics } from '@/lib/mock-data'
import { Gauge, Activity, Zap } from 'lucide-react'

export default function MetricsPanel() {
  const metrics = [
    {
      label: 'Current Score',
      value: `${mockLiveMetrics.currentScore}%`,
      icon: Gauge,
      color: 'primary',
    },
    {
      label: 'Neck Angle',
      value: `${mockLiveMetrics.neckAngle}°`,
      icon: Activity,
      color: 'secondary',
    },
    {
      label: 'Spine Alignment',
      value: `${mockLiveMetrics.spineAlignment}°`,
      icon: Zap,
      color: 'accent',
    },
    {
      label: 'Session Duration',
      value: `${mockLiveMetrics.sessionDuration}s`,
      icon: Activity,
      color: 'primary',
    },
  ]

  return (
    <Card className="p-4 space-y-3">
      <h3 className="font-semibold text-foreground">Live Metrics</h3>

      <div className="space-y-2">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon
          const colorMap = {
            primary: 'bg-primary/10 text-primary',
            secondary: 'bg-secondary/10 text-secondary',
            accent: 'bg-accent/10 text-accent',
          }

          return (
            <div key={idx} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded ${colorMap[metric.color as keyof typeof colorMap]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm text-muted-foreground">{metric.label}</span>
              </div>
              <span className="text-sm font-bold text-foreground">{metric.value}</span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
