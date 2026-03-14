import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Activity, ArrowRight } from 'lucide-react'

export default function LiveMonitorCard() {
  return (
    <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Live Monitor</h3>
            <p className="text-sm text-muted-foreground">Real-time posture analysis</p>
          </div>
        </div>
        <div className="w-3 h-3 bg-destructive rounded-full animate-pulse"></div>
      </div>

      <div className="aspect-video bg-muted rounded-lg mb-6 flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
        <div className="text-center">
          <Activity className="w-12 h-12 text-muted-foreground/50 mx-auto mb-2" />
          <p className="text-muted-foreground text-sm">Camera feed appears here</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Status</p>
          <p className="text-lg font-bold text-secondary">Good</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Score</p>
          <p className="text-lg font-bold text-primary">82%</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Duration</p>
          <p className="text-lg font-bold text-accent">2m 15s</p>
        </div>
      </div>

      <Link href="/live-monitor">
        <Button className="w-full bg-primary hover:bg-primary/90">
          Open Live Monitor
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>
    </Card>
  )
}
