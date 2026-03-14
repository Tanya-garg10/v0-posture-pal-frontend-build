import { NextRequest, NextResponse } from 'next/server'

// Mock alerts endpoint
export async function GET(request: NextRequest) {
  try {
    // Simulate database query delay
    await new Promise(resolve => setTimeout(resolve, 350))

    const alerts = [
      {
        id: 1,
        type: 'Slouching Detected',
        message: 'Your posture has slouched. Please sit up straight.',
        severity: 'high',
        timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
        resolved: false,
        category: 'posture',
      },
      {
        id: 2,
        type: 'Extended Sitting',
        message: 'You have been sitting for 45 minutes. Take a break!',
        severity: 'medium',
        timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
        resolved: true,
        category: 'activity',
      },
      {
        id: 3,
        type: 'Neck Strain',
        message: 'Neck angle detected at 35°. Adjust your screen position.',
        severity: 'high',
        timestamp: new Date(Date.now() - 25 * 60000).toISOString(),
        resolved: false,
        category: 'posture',
      },
      {
        id: 4,
        type: 'Reminder',
        message: 'Time for your afternoon stretch break!',
        severity: 'low',
        timestamp: new Date(Date.now() - 1 * 3600000).toISOString(),
        resolved: true,
        category: 'reminder',
      },
      {
        id: 5,
        type: 'Uneven Shoulders',
        message: 'Your shoulders appear uneven. Try to level them.',
        severity: 'medium',
        timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
        resolved: true,
        category: 'posture',
      },
    ]

    return NextResponse.json(
      {
        success: true,
        data: alerts,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch alerts' },
      { status: 500 }
    )
  }
}
