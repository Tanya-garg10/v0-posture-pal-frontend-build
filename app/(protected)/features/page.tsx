'use client'

import StreakDisplay from '@/components/gamification/streak-display'
import BadgesGrid from '@/components/gamification/badges-grid'
import HealthCoach from '@/components/ai/health-coach'
import BreakReminder from '@/components/ai/break-reminder'
import DeskSetupRecommendation from '@/components/recommendations/desk-setup'
import StretchExercises from '@/components/recommendations/stretch-exercises'
import PoseSkeleton from '@/components/pose/pose-skeleton'
import NotificationCenter from '@/components/notifications/notification-center'
import CorporateDashboard from '@/components/corporate/corporate-dashboard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Flame, Award, Lightbulb, Clock, Activity, Activity as StretchIcon, Zap, Bell, Users } from 'lucide-react'

export default function FeaturesPage() {
  const features = [
    { id: 'gamification', label: 'Gamification', icon: Flame },
    { id: 'ai-coach', label: 'AI Coach', icon: Lightbulb },
    { id: 'setup', label: 'Desk Setup', icon: Clock },
    { id: 'exercises', label: 'Stretches', icon: StretchIcon },
    { id: 'pose', label: 'Pose AI', icon: Zap },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'corporate', label: 'Corporate', icon: Users },
  ]

  return (
    <div className="p-8 space-y-8 max-w-7xl">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold text-foreground tracking-tight">Premium Features</h1>
        <p className="text-lg text-muted-foreground">Explore all advanced PosturePal capabilities for optimal health and productivity</p>
      </div>

      <Tabs defaultValue="gamification" className="w-full">
        <TabsList className="grid grid-cols-4 sm:grid-cols-7 w-full h-auto gap-2 bg-transparent p-0">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <TabsTrigger
                key={feature.id}
                value={feature.id}
                className="flex flex-col items-center gap-2 px-3 py-2 text-xs rounded-lg border border-border/40 bg-white hover:bg-muted data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:border-primary transition-all"
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{feature.label}</span>
              </TabsTrigger>
            )
          })}
        </TabsList>

        {/* Gamification */}
        <TabsContent value="gamification" className="space-y-6 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StreakDisplay />
            <BadgesGrid />
          </div>
        </TabsContent>

        {/* AI Coach */}
        <TabsContent value="ai-coach" className="space-y-6 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <HealthCoach />
            <BreakReminder />
          </div>
        </TabsContent>

        {/* Desk Setup */}
        <TabsContent value="setup" className="mt-8">
          <DeskSetupRecommendation />
        </TabsContent>

        {/* Stretch Exercises */}
        <TabsContent value="exercises" className="mt-8">
          <StretchExercises />
        </TabsContent>

        {/* Pose Skeleton */}
        <TabsContent value="pose" className="mt-8">
          <PoseSkeleton />
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="mt-8">
          <NotificationCenter />
        </TabsContent>

        {/* Corporate Mode */}
        <TabsContent value="corporate" className="mt-8">
          <CorporateDashboard />
        </TabsContent>
      </Tabs>
    </div>
  )
}
