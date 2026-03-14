import { NextRequest, NextResponse } from 'next/server'

// Mock posture score endpoint
export async function GET(request: NextRequest) {
  try {
    // Simulate database query delay
    await new Promise(resolve => setTimeout(resolve, 200))

    const todayScore = 82
    const weekAverage = 78
    const monthAverage = 75
    const bestScore = 95
    const worstScore = 58

    return NextResponse.json(
      {
        success: true,
        data: {
          today: todayScore,
          week: weekAverage,
          month: monthAverage,
          allTime: 72,
          best: bestScore,
          worst: worstScore,
          streak: 5,
          lastUpdated: new Date().toISOString(),
          trend: 'up', // 'up', 'down', 'stable'
          percentageChange: 3.2,
        },
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch posture score' },
      { status: 500 }
    )
  }
}
