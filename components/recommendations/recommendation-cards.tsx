import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { mockRecommendations } from '@/lib/mock-data'
import { Clock, Zap } from 'lucide-react'

export default function RecommendationCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {mockRecommendations.map((rec) => (
        <Card key={rec.id} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
          <div className="h-40 overflow-hidden">
            <img
              src={rec.image}
              alt={rec.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform"
            />
          </div>

          <div className="p-6 flex flex-col flex-1">
            <div className="mb-3">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-foreground">{rec.title}</h3>
                <span className={`px-3 py-1 text-xs font-semibold rounded ${
                  rec.difficulty === 'Easy'
                    ? 'bg-secondary/20 text-secondary'
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {rec.difficulty}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{rec.description}</p>
            </div>

            <div className="flex items-center gap-4 my-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {rec.duration}
              </div>
              <div className="flex items-center gap-1">
                <Zap className="w-4 h-4" />
                {rec.category}
              </div>
            </div>

            <Button className="w-full mt-auto bg-primary hover:bg-primary/90">
              Start Exercise
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
