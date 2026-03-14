import { Card } from '@/components/ui/card'
import { mockAnalytics } from '@/lib/mock-data'
import { TrendingUp, Flame, Target, Clock } from 'lucide-react'

export default function OverviewCards() {
  const cards = [
    {
      title: 'Average Score',
      value: `${mockAnalytics.averageScore}%`,
      icon: Target,
      color: 'primary',
      description: 'Your overall posture score',
    },
    {
      title: 'Today\'s Best',
      value: '85%',
      icon: TrendingUp,
      color: 'secondary',
      description: 'Best score today',
    },
    {
      title: 'Current Streak',
      value: `${mockAnalytics.currentStreak} days`,
      icon: Flame,
      color: 'accent',
      description: 'Keep it going!',
    },
    {
      title: 'Active Time',
      value: '4h 23m',
      icon: Clock,
      color: 'primary',
      description: 'Time monitored today',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon
        const colorClasses = {
          primary: 'bg-primary/10 text-primary',
          secondary: 'bg-secondary/10 text-secondary',
          accent: 'bg-accent/10 text-accent',
        }

        return (
          <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">{card.title}</p>
                <h3 className="text-2xl font-bold text-foreground mb-2">{card.value}</h3>
                <p className="text-xs text-muted-foreground">{card.description}</p>
              </div>
              <div className={`p-3 rounded-lg ${colorClasses[card.color as keyof typeof colorClasses]}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
