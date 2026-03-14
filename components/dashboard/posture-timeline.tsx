'use client'

import { Card } from '@/components/ui/card'
import { mockPostureScores } from '@/lib/mock-data'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts'

export default function PostureTimeline() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Today's Timeline</h3>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-sm rounded-lg bg-primary text-white">24h</button>
          <button className="px-3 py-1 text-sm rounded-lg hover:bg-muted text-foreground">Week</button>
          <button className="px-3 py-1 text-sm rounded-lg hover:bg-muted text-foreground">Month</button>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockPostureScores} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="time" stroke="#6b7280" />
            <YAxis stroke="#6b7280" domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '0.5rem',
              }}
              labelStyle={{ color: '#1a1a1a' }}
            />
            <Area
              type="monotone"
              dataKey="score"
              stroke="#3b82f6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorScore)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Average</p>
          <p className="text-lg font-semibold text-foreground">79%</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Best</p>
          <p className="text-lg font-semibold text-secondary">85%</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Worst</p>
          <p className="text-lg font-semibold text-destructive">65%</p>
        </div>
      </div>
    </Card>
  )
}
