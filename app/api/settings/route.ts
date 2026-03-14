import { NextRequest, NextResponse } from 'next/server'

// Mock settings endpoint - GET for fetching, POST for updating
export async function GET(request: NextRequest) {
  try {
    // Simulate database query delay
    await new Promise(resolve => setTimeout(resolve, 250))

    const settings = {
      profile: {
        name: 'Alex Johnson',
        email: 'alex.johnson@example.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
        timezone: 'America/New_York',
      },
      notifications: {
        emailAlerts: true,
        pushNotifications: true,
        weeklyReport: true,
        dailyReminders: true,
      },
      monitoring: {
        sensitivityLevel: 7,
        monitoringDuration: 480, // minutes
        autoStartMonitoring: false,
        breakFrequency: 60, // minutes
      },
      display: {
        theme: 'light',
        language: 'en',
        metricSystem: 'imperial',
      },
      privacy: {
        dataRetention: 90, // days
        shareAnalytics: true,
        shareAnomalousData: false,
      },
      devices: [
        {
          id: 1,
          name: 'MacBook Pro',
          type: 'camera',
          status: 'connected',
          lastSync: new Date(Date.now() - 5 * 60000).toISOString(),
        },
      ],
    }

    return NextResponse.json(
      {
        success: true,
        data: settings,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch settings' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 400))

    // In a real app, this would update the database
    console.log('Settings updated:', body)

    return NextResponse.json(
      {
        success: true,
        message: 'Settings updated successfully',
        data: body,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update settings' },
      { status: 500 }
    )
  }
}
