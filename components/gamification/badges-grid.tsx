'use client'

import { Card } from '@/components/ui/card'
import { Award, Zap, Sunrise, Shield, Activity, Lock } from 'lucide-react'

export default function BadgesGrid() {
  const badges = [
    {
      name: 'Perfect Week',
      description: '7 consecutive days of 80+ score',
      earned: true,
      icon: Award,
      color: 'from-purple-400 to-pink-400',
    },
    {
      name: 'Stretch Champion',
      description: 'Completed 50 stretch exercises',
      earned: true,
      icon: Zap,
      color: 'from-yellow-400 to-orange-400',
    },
    {
      name: 'Early Bird',
      description: 'Good posture before 8 AM for 5 days',
      earned: true,
      icon: Sunrise,
      color: 'from-blue-400 to-cyan-400',
    },
    {
      name: 'No Slouch',
      description: '0 slouch detections in a day',
      earned: false,
      progress: 75,
      icon: Shield,
      color: 'from-green-400 to-emerald-400',
    },
    {
      name: 'Marathon Sitter',
      description: '30+ hours of monitoring',
      earned: false,
      progress: 42,
      icon: Activity,
      color: 'from-red-400 to-rose-400',
    },
    {
      name: 'Wellness Master',
      description: 'Achieve 90+ score for 14 consecutive days',
      earned: false,
      progress: 0,
      icon: Lock,
      color: 'from-gray-400 to-slate-400',
    },
  ]

  return (
    <Card className="p-7 border-border/60">
      <h3 className="text-xl font-semibold text-foreground mb-6">Badges & Achievements</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {badges.map((badge, idx) => {
          const Icon = badge.icon
          const isEarned = badge.earned
          const progress = 'progress' in badge ? badge.progress : 0

          return (
            <div
              key={idx}
              className={`relative group ${
                !isEarned ? 'opacity-50' : ''
              }`}
            >
              <div
                className={`p-4 rounded-xl border-2 text-center transition-all cursor-pointer ${
                  isEarned
                    ? `bg-gradient-to-br ${badge.color} border-transparent shadow-lg hover:shadow-xl`
                    : 'bg-muted border-dashed border-muted-foreground/30 hover:border-muted-foreground/50'
                }`}
              >
                <div className="flex justify-center mb-3">
                  <div
                    className={`p-3 rounded-lg ${
                      isEarned
                        ? 'bg-white/30'
                        : 'bg-muted-foreground/10'
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${isEarned ? 'text-white' : 'text-muted-foreground'}`} />
                  </div>
                </div>
                <p className={`text-xs font-bold mb-1 ${isEarned ? 'text-white' : 'text-foreground'}`}>
                  {badge.name}
                </p>
                <p className={`text-xs ${isEarned ? 'text-white/80' : 'text-muted-foreground'}`}>
                  {badge.description}
                </p>
              </div>

              {!isEarned && progress > 0 && (
                <div className="absolute bottom-2 left-2 right-2 mt-2">
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground text-center mt-1 font-semibold">{progress}%</p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <p className="text-xs text-muted-foreground mt-6 text-center">
        Unlock more badges by achieving milestones and maintaining healthy posture habits.
      </p>
    </Card>
  )
}
