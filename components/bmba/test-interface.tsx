"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Clock, ChevronLeft, ChevronRight, Flag, AlertTriangle } from "lucide-react"

interface Question {
  id: string
  subject: string
  question: string
  options: string[]
  correctAnswer: number
}

interface TestInterfaceProps {
  selectedSubjects: string[]
  onFinishTest: (results: any) => void
}

// Mock questions data
const mockQuestions: Question[] = [
  {
    id: "1",
    subject: "matematika",
    question: "2x + 5 = 13 tenglamaning yechimi qanday?",
    options: ["x = 3", "x = 4", "x = 5", "x = 6"],
    correctAnswer: 1,
  },
  {
    id: "2",
    subject: "ona-tili",
    question: "Qaysi so'z turkumiga mansub: 'chiroyli'?",
    options: ["Ot", "Sifat", "Fe'l", "Ravish"],
    correctAnswer: 1,
  },
  {
    id: "3",
    subject: "tarix",
    question: "O'zbekiston mustaqillik e'lon qilgan sana?",
    options: ["1990-yil", "1991-yil", "1992-yil", "1993-yil"],
    correctAnswer: 1,
  },
]

export function TestInterface({ selectedSubjects, onFinishTest }: TestInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<{ [key: string]: number }>({})
  const [timeLeft, setTimeLeft] = useState(3 * 60 * 60) // 3 hours in seconds
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set())

  const questions = mockQuestions // In real app, filter by selectedSubjects

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleFinishTest()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setAnswers({
      ...answers,
      [questions[currentQuestion].id]: answerIndex,
    })
  }

  const handleFlagQuestion = () => {
    const questionId = questions[currentQuestion].id
    const newFlagged = new Set(flaggedQuestions)
    if (newFlagged.has(questionId)) {
      newFlagged.delete(questionId)
    } else {
      newFlagged.add(questionId)
    }
    setFlaggedQuestions(newFlagged)
  }

  const handleFinishTest = () => {
    const results = {
      answers,
      timeSpent: 3 * 60 * 60 - timeLeft,
      totalQuestions: questions.length,
      answeredQuestions: Object.keys(answers).length,
    }
    onFinishTest(results)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100
  const answeredCount = Object.keys(answers).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>BMBA Test</span>
            </CardTitle>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-lg px-3 py-1">
                {formatTime(timeLeft)}
              </Badge>
              <Badge variant="secondary">
                {answeredCount}/{questions.length} javob berilgan
              </Badge>
            </div>
          </div>
          <Progress value={progress} className="w-full" />
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Question */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">
                    Savol {currentQuestion + 1}/{questions.length}
                  </Badge>
                  <Badge>{questions[currentQuestion].subject}</Badge>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleFlagQuestion}
                  className={flaggedQuestions.has(questions[currentQuestion].id) ? "bg-yellow-100" : ""}
                >
                  <Flag className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <h2 className="text-lg font-medium leading-relaxed">{questions[currentQuestion].question}</h2>

              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <Button
                    key={index}
                    variant={answers[questions[currentQuestion].id] === index ? "default" : "outline"}
                    className="w-full justify-start text-left h-auto p-4"
                    onClick={() => handleAnswerSelect(index)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span>{option}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Oldingi
            </Button>

            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={handleFinishTest}
                className="text-red-600 border-red-200 bg-transparent"
              >
                <AlertTriangle className="mr-2 h-4 w-4" />
                Testni yakunlash
              </Button>
            </div>

            <Button
              onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
              disabled={currentQuestion === questions.length - 1}
            >
              Keyingi
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Question Navigator */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Savollar navigatsiyasi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-2">
                {questions.map((_, index) => (
                  <Button
                    key={index}
                    variant={currentQuestion === index ? "default" : "outline"}
                    size="sm"
                    className={`relative ${
                      answers[questions[index].id] !== undefined
                        ? "bg-green-100 border-green-300"
                        : flaggedQuestions.has(questions[index].id)
                          ? "bg-yellow-100 border-yellow-300"
                          : ""
                    }`}
                    onClick={() => setCurrentQuestion(index)}
                  >
                    {index + 1}
                    {flaggedQuestions.has(questions[index].id) && (
                      <Flag className="absolute -top-1 -right-1 h-3 w-3 text-yellow-600" />
                    )}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Legend */}
          <Card>
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
                <span>Javob berilgan</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded"></div>
                <span>Belgilangan</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-4 h-4 border border-gray-300 rounded"></div>
                <span>Javob berilmagan</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
