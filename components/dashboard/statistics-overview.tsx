"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function StatisticsOverview() {
  const { subjectProgress } = useAuth()

  const totalVideosWatched = subjectProgress.reduce((sum, p) => sum + p.videosWatched, 0)
  const totalVideos = subjectProgress.reduce((sum, p) => sum + p.totalVideos, 0)
  const averageScore =
    subjectProgress.length > 0
      ? subjectProgress.reduce((sum, p) => sum + p.averageScore, 0) / subjectProgress.length
      : 0
  const totalTestsCompleted = subjectProgress.reduce((sum, p) => sum + p.testsCompleted, 0)

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Ko'rilgan Darslar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalVideosWatched}</div>
          <p className="text-xs text-muted-foreground">Jami {totalVideos} ta</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">O'rtacha Baho</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{averageScore.toFixed(1)}</div>
          <p className="text-xs text-muted-foreground">100 dan</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Tugatilgan Testlar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalTestsCompleted}</div>
          <p className="text-xs text-muted-foreground">Jami</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Yozilgan Fanlar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{subjectProgress.length}</div>
          <p className="text-xs text-muted-foreground">Kurslar</p>
        </CardContent>
      </Card>
    </div>
  )
}
