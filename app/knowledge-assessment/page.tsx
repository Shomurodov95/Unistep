"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

const ASSESSMENT_QUESTIONS = [
  {
    id: 1,
    question: "Quyidagi sonlardan eng katta qaysi biri?",
    options: ["1/2", "2/3", "3/4", "4/5"],
    correct: 3,
    level: "beginner",
  },
  {
    id: 2,
    question: "O'zbekiston poytaxti qaysi shahar?",
    options: ["Samarqand", "Tashkent", "Buxoro", "Xiva"],
    correct: 1,
    level: "beginner",
  },
  {
    id: 3,
    question: "Quyidagi kimyoviy formulalardan qaysi biri to'g'ri?",
    options: ["H2O2", "CO3", "NaCl2", "H2SO5"],
    correct: 2,
    level: "intermediate",
  },
  {
    id: 4,
    question: "Quyidagi davlatlardan qaysi biri Osiyo qitasida joylashgan?",
    options: ["Braziliya", "Yaponiya", "Germaniya", "Kanada"],
    correct: 1,
    level: "intermediate",
  },
  {
    id: 5,
    question: "Quyidagi fizika qonunlaridan qaysi biri Nyutonning birinchi qonuni?",
    options: [
      "F = ma",
      "Jism tashqi kuch ta'siri bo'lmasa, o'z holatini o'zgartirmaydi",
      "Harakat miqdori o'zgarmas",
      "Energiya saqlanadi",
    ],
    correct: 1,
    level: "advanced",
  },
]

export default function KnowledgeAssessmentPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const { user, setKnowledgeAssessment } = useAuth()
  const router = useRouter()

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen">Yuklanmoqda...</div>
  }

  const handleAnswer = (optionIndex: number) => {
    const question = ASSESSMENT_QUESTIONS[currentQuestion]
    const isCorrect = optionIndex === question.correct
    const newAnswers = [...answers, optionIndex]
    setAnswers(newAnswers)

    if (isCorrect) {
      setScore(score + 1)
    }

    if (currentQuestion < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      const finalScore = isCorrect ? score + 1 : score
      const percentage = (finalScore / ASSESSMENT_QUESTIONS.length) * 100
      let level: "beginner" | "intermediate" | "advanced" = "beginner"

      if (percentage >= 80) {
        level = "advanced"
      } else if (percentage >= 60) {
        level = "intermediate"
      }

      setKnowledgeAssessment({
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        score: finalScore,
        totalQuestions: ASSESSMENT_QUESTIONS.length,
        level,
        completedAt: new Date(),
      })

      setShowResults(true)
    }
  }

  if (showResults) {
    const percentage = (score / ASSESSMENT_QUESTIONS.length) * 100
    let level: "beginner" | "intermediate" | "advanced" = "beginner"
    if (percentage >= 80) level = "advanced"
    else if (percentage >= 60) level = "intermediate"

    const levelNames = {
      beginner: "Boshlang'ich",
      intermediate: "O'rta",
      advanced: "Yuqori",
    }

    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-center">Sinov natijalari</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-purple-600 mb-2">
                  {score}/{ASSESSMENT_QUESTIONS.length}
                </div>
                <p className="text-lg text-muted-foreground">{Math.round(percentage)}%</p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <p className="text-sm text-muted-foreground mb-1">Sizning bilim darajasi:</p>
                <p className="text-2xl font-bold text-purple-600">{levelNames[level]}</p>
              </div>

              <Button onClick={() => router.push("/profile")} className="w-full">
                Profilga o'tish
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  const question = ASSESSMENT_QUESTIONS[currentQuestion]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-muted-foreground">
                Savol {currentQuestion + 1}/{ASSESSMENT_QUESTIONS.length}
              </span>
              <span className="text-sm font-medium text-muted-foreground">
                {Math.round(((currentQuestion + 1) / ASSESSMENT_QUESTIONS.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / ASSESSMENT_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>

          <Card>
            <CardContent className="pt-8">
              <h2 className="text-xl font-semibold mb-6 text-foreground">{question.question}</h2>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className="w-full p-4 text-left border-2 border-border rounded-lg hover:border-purple-600 hover:bg-purple-50 transition-all"
                  >
                    <span className="font-medium text-foreground">{option}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
