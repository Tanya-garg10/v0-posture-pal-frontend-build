'use client'

import { Card } from '@/components/ui/card'
import { mockPoseSkeleton } from '@/lib/mock-data'
import { useEffect, useRef } from 'react'

interface PosePoint {
  x: number
  y: number
  confidence: number
}

interface PoseSkeleton {
  [key: string]: PosePoint
}

const CONNECTIONS = [
  // Head
  ['nose', 'leftEye'],
  ['nose', 'rightEye'],
  ['leftEye', 'leftEar'],
  ['rightEye', 'rightEar'],
  // Torso
  ['leftShoulder', 'rightShoulder'],
  ['leftShoulder', 'leftHip'],
  ['rightShoulder', 'rightHip'],
  ['leftHip', 'rightHip'],
  // Left arm
  ['leftShoulder', 'leftElbow'],
  ['leftElbow', 'leftWrist'],
  // Right arm
  ['rightShoulder', 'rightElbow'],
  ['rightElbow', 'rightWrist'],
  // Left leg
  ['leftHip', 'leftKnee'],
  ['leftKnee', 'leftAnkle'],
  // Right leg
  ['rightHip', 'rightKnee'],
  ['rightKnee', 'rightAnkle'],
]

export default function PoseSkeleton() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pose = mockPoseSkeleton as PoseSkeleton

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = 600
    canvas.height = 600

    // Fill background with subtle gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, '#f8f9fa')
    gradient.addColorStop(1, '#f0f4f8')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Scale points to canvas
    const scale = 1.2
    const offsetX = (canvas.width - 640 * scale) / 2
    const offsetY = (canvas.height - 500 * scale) / 2

    const scalePoint = (p: PosePoint) => ({
      x: p.x * scale + offsetX,
      y: p.y * scale + offsetY,
      confidence: p.confidence,
    })

    // Draw connections (skeleton lines)
    ctx.strokeStyle = '#2563eb'
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    CONNECTIONS.forEach(([from, to]) => {
      const fromPoint = scalePoint(pose[from])
      const toPoint = scalePoint(pose[to])

      const avgConfidence = (fromPoint.confidence + toPoint.confidence) / 2
      ctx.globalAlpha = avgConfidence

      ctx.beginPath()
      ctx.moveTo(fromPoint.x, fromPoint.y)
      ctx.lineTo(toPoint.x, toPoint.y)
      ctx.stroke()
    })

    ctx.globalAlpha = 1

    // Draw joints (points)
    Object.entries(pose).forEach(([key, point]) => {
      const scaledPoint = scalePoint(point)

      // Draw outer circle
      ctx.fillStyle = `rgba(37, 99, 235, ${point.confidence * 0.3})`
      ctx.beginPath()
      ctx.arc(scaledPoint.x, scaledPoint.y, 8, 0, Math.PI * 2)
      ctx.fill()

      // Draw inner circle
      ctx.fillStyle = `hsl(217, 91%, 60%)`
      ctx.beginPath()
      ctx.arc(scaledPoint.x, scaledPoint.y, 5, 0, Math.PI * 2)
      ctx.fill()

      // Draw confidence indicator
      if (point.confidence < 0.9) {
        ctx.strokeStyle = '#fbbf24'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(scaledPoint.x, scaledPoint.y, 8, 0, Math.PI * 2)
        ctx.stroke()
      }
    })

    // Draw center of mass
    const points = Object.values(pose)
    const centerX = points.reduce((sum, p) => sum + scalePoint(p).x, 0) / points.length
    const centerY = points.reduce((sum, p) => sum + scalePoint(p).y, 0) / points.length

    ctx.strokeStyle = '#10b981'
    ctx.lineWidth = 1.5
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.arc(centerX, centerY, 30, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])
  }, [pose])

  return (
    <Card className="p-7 border-border/60 bg-gradient-to-br from-blue-50/30 to-purple-50/30">
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-foreground">AI Pose Skeleton</h3>

        <div className="flex flex-col items-center">
          <canvas
            ref={canvasRef}
            className="max-w-full border-2 border-dashed border-border/40 rounded-xl shadow-sm"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-3 bg-white rounded-lg border border-primary/30 text-center">
            <p className="text-xs text-muted-foreground mb-1">Pose Points</p>
            <p className="text-lg font-bold text-primary">17</p>
          </div>
          <div className="p-3 bg-white rounded-lg border border-secondary/30 text-center">
            <p className="text-xs text-muted-foreground mb-1">Avg Confidence</p>
            <p className="text-lg font-bold text-secondary">96%</p>
          </div>
          <div className="p-3 bg-white rounded-lg border border-accent/30 text-center">
            <p className="text-xs text-muted-foreground mb-1">FPS</p>
            <p className="text-lg font-bold text-accent">30</p>
          </div>
        </div>

        <div className="space-y-2 p-4 bg-muted/40 rounded-lg">
          <p className="text-xs font-semibold text-foreground uppercase tracking-wide">Live Analysis:</p>
          <div className="space-y-1.5 text-xs text-muted-foreground">
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              Good Posture Detected - Spine Aligned
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              Shoulders Level - Minimal Tension
            </p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
              Screen Distance Optimal - 55cm Recommended
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
