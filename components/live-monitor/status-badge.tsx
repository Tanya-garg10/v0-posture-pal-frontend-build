import { CheckCircle2 } from 'lucide-react'

export default function StatusBadge() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-3 h-3 bg-secondary rounded-full animate-pulse"></div>
      <div>
        <p className="text-sm font-semibold text-foreground">Status: Good</p>
        <p className="text-xs text-muted-foreground">Excellent posture detected</p>
      </div>
    </div>
  )
}
