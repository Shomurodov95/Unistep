"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export function SubjectComparison() {
  const { subjectProgress } = useAuth()

  if (subjectProgress.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Fanlar bo'yicha taqqoslash</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Hali fanlarga yozilmadingiz</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Fanlar bo'yicha taqqoslash</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {subjectProgress.map((progress) => (
          <div key={progress.subjectId}>
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold">{progress.subjectName}</h4>
              <span className="text-sm font-medium">{progress.averageScore.toFixed(1)}/100</span>
            </div>
            <Progress value={progress.averageScore} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
