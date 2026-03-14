'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play, Clock, RotateCcw } from 'lucide-react'
import { mockStretchExercises } from '@/lib/mock-data'
import { useState } from 'react'

export default function StretchExercises() {
  const [selectedExercise, setSelectedExercise] = useState<typeof mockStretchExercises[0] | null>(null)
  const exercises = mockStretchExercises

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100/60 text-green-800 border-green-200'
      case 'medium':
        return 'bg-amber-100/60 text-amber-800 border-amber-200'
      case 'hard':
        return 'bg-red-100/60 text-red-800 border-red-200'
      default:
        return 'bg-muted text-foreground border-border'
    }
  }

  return (
    <Card className="p-7 border-border/60">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-foreground">Stretch Exercises</h3>
          <RotateCcw className="w-5 h-5 text-primary" />
        </div>

        {selectedExercise ? (
          <div className="space-y-6 animate-in fade-in-50 duration-200">
            <button
              onClick={() => setSelectedExercise(null)}
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              ← Back to list
            </button>

            <div className="p-6 bg-gradient-to-br from-muted/50 to-muted/30 rounded-xl">
              <h4 className="text-2xl font-bold text-foreground mb-4">{selectedExercise.name}</h4>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-white rounded-lg border border-border/40">
                  <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Duration</p>
                  <p className="text-xl font-bold text-foreground">{selectedExercise.duration}s</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border border-border/40">
                  <Play className="w-6 h-6 text-secondary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Reps</p>
                  <p className="text-xl font-bold text-foreground">{selectedExercise.reps}x</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border border-border/40">
                  <p className="text-xs text-muted-foreground mb-1">Target</p>
                  <p className="text-sm font-bold text-foreground capitalize">{selectedExercise.targetArea}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-border/40 mb-6">
                <p className="text-sm leading-relaxed text-foreground mb-4">{selectedExercise.instructions}</p>

                <div className="space-y-3">
                  <p className="text-xs font-semibold text-foreground uppercase tracking-wide">Pro Tips:</p>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Move slowly and avoid bouncing</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Stop if you feel sharp pain</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Breathe deeply throughout the exercise</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full bg-primary hover:bg-primary/90 h-11">
                  <Play className="w-4 h-4 mr-2" />
                  Start Exercise
                </Button>
                <Button
                  onClick={() => setSelectedExercise(null)}
                  variant="outline"
                  className="w-full"
                >
                  Choose Different Exercise
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {exercises.map((exercise) => (
              <div
                key={exercise.id}
                onClick={() => setSelectedExercise(exercise)}
                className="p-5 border border-border/40 rounded-xl hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                    {exercise.name}
                  </h4>
                  <span className={`text-xs font-semibold px-2 py-1 rounded border ${getDifficultyColor(exercise.difficulty)}`}>
                    {exercise.difficulty}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground mb-3">{exercise.instructions}</p>

                <div className="flex items-center gap-4 text-xs font-medium text-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    {exercise.duration}s
                  </div>
                  <div className="flex items-center gap-1">
                    <RotateCcw className="w-3.5 h-3.5 text-secondary" />
                    {exercise.reps}x
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}
