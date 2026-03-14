import { NextRequest, NextResponse } from 'next/server'

// Mock posture history data
export async function GET(request: NextRequest) {
  try {
    // Simulate database query delay
    await new Promise(resolve => setTimeout(resolve, 300))

    const generateHistoryData = () => {
      const data = []
      const now = new Date()
      
      for (let i = 0; i < 24; i++) {
        const time = new Date(now.getTime() - i * 60 * 60000)
        data.push({
          timestamp: time.toISOString(),
          hour: time.getHours().toString().padStart(2, '0') + ':00',
          score: Math.round(Math.random() * 40 + 60),
          minutesMonitored: Math.round(Math.random() * 45 + 15),
          alerts: Math.round(Math.random() * 3),
        })
      }
      return data.reverse()
    }

    return NextResponse.json(
      {
        success: true,
        data: generateHistoryData(),
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch posture history' },
      { status: 500 }
    )
  }
}
