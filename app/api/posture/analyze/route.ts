import { NextRequest, NextResponse } from 'next/server'

// Mock response for real-time posture analysis
export async function POST(request: NextRequest) {
  try {
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // Generate realistic mock data for posture analysis
    const neckAngle = Math.round(Math.random() * 45) + 5
    const spineAlignment = Math.round(Math.random() * 100)
    const shoulderLevel = Math.round(Math.random() * 20) - 10

    return NextResponse.json(
      {
        success: true,
        data: {
          timestamp: new Date().toISOString(),
          neckAngle,
          spineAlignment,
          shoulderLevel,
          overallScore: Math.round((spineAlignment + (100 - Math.abs(shoulderLevel) * 2)) / 2),
          status: spineAlignment > 70 ? 'good' : spineAlignment > 50 ? 'fair' : 'poor',
          detectedIssues: {
            slouching: spineAlignment < 60,
            neckStrain: neckAngle > 25,
            unevenShoulders: Math.abs(shoulderLevel) > 10,
          },
        },
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to analyze posture' },
      { status: 500 }
    )
  }
}
