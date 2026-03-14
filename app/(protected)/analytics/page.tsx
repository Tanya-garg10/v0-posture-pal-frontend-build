import WeeklyChart from '@/components/analytics/weekly-chart'
import DailyScoreGraph from '@/components/analytics/daily-score-graph'
import PostureDoughnut from '@/components/analytics/posture-doughnut'
import InsightsCards from '@/components/analytics/insights-cards'
import HeatmapSection from '@/components/analytics/heatmap-section'
import { Card } from '@/components/ui/card'

export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">Detailed insights into your posture patterns</p>
      </div>

      {/* Insights Cards */}
      <InsightsCards />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WeeklyChart />
        <PostureDoughnut />
      </div>

      {/* Daily Score */}
      <DailyScoreGraph />

      {/* Heatmap */}
      <HeatmapSection />
    </div>
  )
}
