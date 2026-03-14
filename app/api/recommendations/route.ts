import { NextRequest, NextResponse } from 'next/server'

// Mock recommendations endpoint
export async function GET(request: NextRequest) {
  try {
    // Simulate database query delay
    await new Promise(resolve => setTimeout(resolve, 400))

    const recommendations = [
      {
        id: 1,
        title: 'Neck Stretch - 30 seconds',
        category: 'stretch',
        description: 'Gently stretch your neck muscles to relieve tension',
        duration: 30,
        difficulty: 'Easy',
        priority: 'high',
        instructions: [
          'Sit up straight',
          'Slowly tilt your head to the right',
          'Hold for 15 seconds, then repeat on left',
        ],
      },
      {
        id: 2,
        title: 'Shoulder Rolls',
        category: 'exercise',
        description: 'Improve shoulder mobility and reduce tension',
        duration: 45,
        difficulty: 'Easy',
        priority: 'medium',
        instructions: [
          'Stand or sit with good posture',
          'Roll shoulders backward 10 times',
          'Roll shoulders forward 10 times',
        ],
      },
      {
        id: 3,
        title: 'Posture Check-in',
        category: 'mindfulness',
        description: 'Quick awareness exercise to maintain good posture',
        duration: 60,
        difficulty: 'Easy',
        priority: 'high',
        instructions: [
          'Take a moment to assess your current posture',
          'Adjust your position if needed',
          'Set a reminder for the next check-in',
        ],
      },
      {
        id: 4,
        title: 'Standing Desk Breaks',
        category: 'lifestyle',
        description: 'Take frequent breaks to stand and move around',
        duration: 300,
        difficulty: 'Medium',
        priority: 'medium',
        instructions: [
          'Stand up every hour',
          'Walk around for 5 minutes',
          'Stretch while standing',
        ],
      },
    ]

    return NextResponse.json(
      {
        success: true,
        data: recommendations,
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch recommendations' },
      { status: 500 }
    )
  }
}
