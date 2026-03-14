import { Card } from '@/components/ui/card'
import { mockDailyInsights } from '@/lib/mock-data'
import { TrendingUp, Clock, AlertCircle, ArrowUp } from 'lucide-react'

export default function InsightsCards() {
  const iconMap = {
    'trending-up': TrendingUp,
    'clock': Clock,
    'alert-circle': AlertCircle,
    'arrow-up': ArrowUp,
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {mockDailyInsights.map((insight, idx) => {
        const Icon = iconMap[insight.icon as keyof typeof iconMap]

        return (
          <Card key={idx} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">{insight.title}</p>
                <h3 className="text-2xl font-bold text-foreground">{insight.value}</h3>
                <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
              </div>
              <div className="p-2 bg-primary/10 rounded-lg text-primary flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
