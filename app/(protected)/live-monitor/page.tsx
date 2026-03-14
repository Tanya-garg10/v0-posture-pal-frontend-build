import CameraFeed from '@/components/live-monitor/camera-feed'
import StatusBadge from '@/components/live-monitor/status-badge'
import MetricsPanel from '@/components/live-monitor/metrics-panel'
import DetectedIssues from '@/components/live-monitor/detected-issues'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play, Pause, RotateCcw } from 'lucide-react'

export default function LiveMonitorPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Live Monitor</h1>
        <p className="text-muted-foreground">Real-time posture monitoring and analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Camera Feed */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="overflow-hidden">
            <CameraFeed />
          </Card>

          {/* Controls */}
          <Card className="p-4 flex items-center justify-between">
            <StatusBadge />
            <div className="flex gap-2">
              <Button className="gap-2">
                <Play className="w-4 h-4" />
                Start
              </Button>
              <Button variant="outline">
                <Pause className="w-4 h-4" />
              </Button>
              <Button variant="outline">
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Panel */}
        <div className="space-y-4">
          <MetricsPanel />
          <DetectedIssues />
        </div>
      </div>
    </div>
  )
}
