"use client"

import type { SubjectProgress } from "@/types/user"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface SubjectProgressCardProps {
  progress: SubjectProgress
}

export function SubjectProgressCard({ progress }: SubjectProgressCardProps) {
  const videoProgress = (progress.videosWatched / progress.totalVideos) * 100
  const testProgress = progress.testsCompleted > 0 ? progress.averageScore : 0

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{progress.subjectName}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Video darslar</span>
            <span className="font-semibold">
              {progress.videosWatched}/{progress.totalVideos}
            </span>
          </div>
          <Progress value={videoProgress} className="h-2" />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>O'rtacha baho</span>
            <span className="font-semibold">{progress.averageScore.toFixed(1)}/100</span>
          </div>
          <Progress value={testProgress} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Testlar</p>
            <p className="font-semibold">{progress.testsCompleted}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Qolgan kunlar</p>
            <p className="font-semibold text-primary">{progress.daysRemaining}</p>
          </div>
        </div>

        <div className="text-xs text-muted-foreground pt-2 border-t">
          <p>Boshlanish: {new Date(progress.courseStartDate).toLocaleDateString("uz-UZ")}</p>
          <p>Tugash: {new Date(progress.courseEndDate).toLocaleDateString("uz-UZ")}</p>
        </div>
      </CardContent>
    </Card>
  )
}
