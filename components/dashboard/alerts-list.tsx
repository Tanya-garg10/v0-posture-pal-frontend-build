import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockAlerts } from '@/lib/mock-data'
import { AlertCircle, CheckCircle2, Clock, ArrowRight } from 'lucide-react'

function formatTime(date: Date) {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)

  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return date.toLocaleDateString()
}

export default function AlertsList() {
  const recentAlerts = mockAlerts.slice(0, 3)

  return (
    <Card className="p-6 border-border/60">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-foreground">Recent Alerts</h3>
        <Link href="/alerts">
          <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 h-8">
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </div>

      {recentAlerts.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-muted-foreground text-sm">No recent alerts. Keep up the great posture!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {recentAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-xl border transition-all ${
                alert.resolved
                  ? 'bg-secondary/8 border-secondary/30 hover:bg-secondary/12'
                  : 'bg-destructive/8 border-destructive/30 hover:bg-destructive/12'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                  {alert.resolved ? (
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-destructive" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-foreground text-sm">{alert.type}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{alert.message}</p>
                    </div>
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-semibold flex-shrink-0 ${
                        alert.severity === 'high'
                          ? 'bg-destructive/20 text-destructive'
                          : alert.severity === 'medium'
                          ? 'bg-amber-200/40 text-amber-900'
                          : 'bg-blue-200/40 text-blue-900'
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {formatTime(alert.timestamp)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
