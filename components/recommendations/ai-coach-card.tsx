import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lightbulb, MessageCircle } from 'lucide-react'

export default function AICoachCard() {
  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
          <Lightbulb className="w-8 h-8 text-primary" />
        </div>

        <div>
          <h3 className="text-lg font-bold text-foreground mb-2">AI Coach</h3>
          <p className="text-sm text-muted-foreground">
            Get personalized guidance based on your posture patterns and goals
          </p>
        </div>

        <div className="space-y-2 text-left bg-white/50 rounded-lg p-3">
          <div className="flex items-start gap-2">
            <span className="text-primary text-lg flex-shrink-0">💡</span>
            <div className="text-sm">
              <p className="font-semibold text-foreground">Today's Insight</p>
              <p className="text-muted-foreground text-xs mt-1">You have a tendency to slouch after 3 PM. Try taking a 5-minute stretch break at 2:45 PM.</p>
            </div>
          </div>
        </div>

        <Button className="w-full gap-2 bg-primary hover:bg-primary/90">
          <MessageCircle className="w-4 h-4" />
          Chat with Coach
        </Button>
      </div>
    </Card>
  )
}
