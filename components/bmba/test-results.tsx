"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Clock, Target, BarChart3, Download } from "lucide-react"

interface TestResultsProps {
  results: {
    answers: { [key: string]: number }
    timeSpent: number
    totalQuestions: number
    answeredQuestions: number
  }
  onRetakeTest: () => void
}

export function TestResults({ results, onRetakeTest }: TestResultsProps) {
  // Mock calculation - in real app, compare with correct answers
  const correctAnswers = Math.floor(results.answeredQuestions * 0.75) // 75% correct rate
  const score = (correctAnswers / results.totalQuestions) * 189.4
  const percentage = (correctAnswers / results.totalQuestions) * 100

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}s ${minutes}d`
  }

  const getScoreColor = (score: number) => {
    if (score >= 150) return "text-green-600"
    if (score >= 120) return "text-yellow-600"
    return "text-red-600"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 150) return "A'lo"
    if (score >= 120) return "Yaxshi"
    if (score >= 90) return "Qoniqarli"
    return "Qoniqarsiz"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="text-center">
        <CardHeader>
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <Trophy className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Test yakunlandi!</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-center">
              <div className={`text-4xl font-bold ${getScoreColor(score)}`}>{score.toFixed(1)}</div>
              <div className="text-sm text-muted-foreground">189.4 balldan</div>
              <Badge className="mt-2" variant={score >= 120 ? "default" : "secondary"}>
                {getScoreLabel(score)}
              </Badge>
            </div>
            <Progress value={percentage} className="w-full max-w-md mx-auto" />
          </div>
        </CardContent>
      </Card>

      {/* Detailed Results */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <Target className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{correctAnswers}</div>
            <div className="text-sm text-muted-foreground">To'g'ri javoblar</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <BarChart3 className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{percentage.toFixed(1)}%</div>
            <div className="text-sm text-muted-foreground">Muvaffaqiyat</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{formatTime(results.timeSpent)}</div>
            <div className="text-sm text-muted-foreground">Sarflangan vaqt</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Trophy className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold">{results.answeredQuestions}</div>
            <div className="text-sm text-muted-foreground">Javob berilgan</div>
          </CardContent>
        </Card>
      </div>

      {/* Subject Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Fanlar bo'yicha natijalar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {["Matematika", "Ona tili", "Tarix"].map((subject, index) => (
              <div key={subject} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-sm">
                    {index + 1}
                  </div>
                  <span className="font-medium">{subject}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Progress value={Math.random() * 100} className="w-24" />
                  <span className="text-sm font-medium w-12">{(Math.random() * 15).toFixed(0)}/15</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button onClick={onRetakeTest} className="flex-1">
          Testni qayta topshirish
        </Button>
        <Button variant="outline" className="flex-1 bg-transparent">
          <Download className="mr-2 h-4 w-4" />
          Natijalarni yuklab olish
        </Button>
      </div>
    </div>
  )
}
