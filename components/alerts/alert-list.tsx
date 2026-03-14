'use client'

import { useState } from 'react'
import AlertItem from './alert-item'
import { mockAlerts } from '@/lib/mock-data'
import { Card } from '@/components/ui/card'

export default function AlertList({ filter = 'all' }: { filter?: string }) {
  const [alerts] = useState(mockAlerts)

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === 'unresolved') return !alert.resolved
    if (filter === 'critical') return alert.severity === 'high'
    if (filter === 'reminder') return alert.type === 'Break Reminder'
    return true
  })

  if (filteredAlerts.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-muted-foreground text-lg">No alerts found</p>
        <p className="text-sm text-muted-foreground mt-2">Great job! Keep up your good posture.</p>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {filteredAlerts.map((alert) => (
        <AlertItem key={alert.id} alert={alert} />
      ))}
    </div>
  )
}
