'use client'

import { Card } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

export default function PostureScoreRing() {
  const score = 79
  const data = [
    { name: 'score', value: score },
    { name: 'remaining', value: 100 - score },
  ]

  const getColor = (value: number) => {
    if (value >= 80) return '#10b981'
    if (value >= 60) return '#f59e0b'
    return '#ef4444'
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Today's Score</h3>

      <div className="flex justify-center mb-4">
        <div className="relative w-32 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={65}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                <Cell fill={getColor(score)} />
                <Cell fill="#f3f4f6" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-2xl font-bold text-foreground">{score}%</p>
            <p className="text-xs text-muted-foreground">Good</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Good posture</span>
          <span className="font-semibold text-foreground">68%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Fair posture</span>
          <span className="font-semibold text-foreground">22%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Poor posture</span>
          <span className="font-semibold text-foreground">10%</span>
        </div>
      </div>
    </Card>
  )
}
