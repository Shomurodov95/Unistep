"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
}

const ASSESSMENT_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "2 + 2 = ?",
    options: ["3", "4", "5", "6"],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "O'zbekiston poytaxti qaysi shahar?",
    options: ["Samarqand", "Tashkent", "Buxoro", "Xiva"],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "Quyidagi elementlardan qaysi biri metallmas?",
    options: ["Temir", "Mis", "Uglerod", "Oltin"],
    correctAnswer: 2,
  },
  {
    id: 4,
    question: "Eng katta sayyora qaysi?",
    options: ["Saturn", "Neptun", "Yupiter", "Uranus"],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: "Fotosintez jarayonida qaysi gaz ishlab chiqariladi?",
    options: ["Azot", "Kislorod", "Karbon dioksid", "Vodorod"],
    correctAnswer: 1,
  },
]

interface KnowledgeQuizProps {
  onComplete: (level: "beginner" | "intermediate" | "advanced", score: number) => void
}

export function KnowledgeQuiz({ onComplete }: KnowledgeQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(ASSESSMENT_QUESTIONS.length).fill(null),
  )
  const [showResults, setShowResults] = useState(false)

  const handleSelectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    setShowResults(true)
  }

  const calculateResults = () => {
    let correctCount = 0
    selectedAnswers.forEach((answer, index) => {
      if (answer === ASSESSMENT_QUESTIONS[index].correctAnswer) {
        correctCount++
      }
    })

    const percentage = (correctCount / ASSESSMENT_QUESTIONS.length) * 100
    let level: "beginner" | "intermediate" | "advanced"

    if (percentage < 40) {
      level = "beginner"
    } else if (percentage < 70) {
      level = "intermediate"
    } else {
      level = "advanced"
    }

    return { correctCount, percentage, level }
  }

  if (showResults) {
    const { correctCount, percentage, level } = calculateResults()

    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Natijalar</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <p className="text-5xl font-bold text-primary mb-2">{percentage.toFixed(0)}%</p>
            <p className="text-xl font-semibold mb-4">
              {correctCount}/{ASSESSMENT_QUESTIONS.length} to'g'ri javob
            </p>
          </div>

          <div className="bg-secondary p-4 rounded-lg text-center">
            <p className="text-sm text-muted-foreground mb-2">Sizning bilim darajangiz:</p>
            <p className="text-2xl font-bold text-primary">
              {level === "beginner" && "Boshlang'ich"}
              {level === "intermediate" && "O'rta"}
              {level === "advanced" && "Yuqori"}
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="text-muted-foreground">
              {level === "beginner" &&
                "Siz boshlang'ich darajada ekanligingiz aniqlandi. Asosiy fanlardan darslarni o'rganishni tavsiya qilamiz."}
              {level === "intermediate" &&
                "Siz o'rta darajada ekanligingiz aniqlandi. Murakkab mavzularni o'rganishni davom ettiring."}
              {level === "advanced" && "Siz yuqori darajada ekanligingiz aniqlandi. Imtihonga tayyorgarlik ko'ring."}
            </p>
          </div>

          <Button onClick={() => onComplete(level, percentage)} className="w-full" size="lg">
            Davom etish
          </Button>
        </CardContent>
      </Card>
    )
  }

  const question = ASSESSMENT_QUESTIONS[currentQuestion]
  const progress = ((currentQuestion + 1) / ASSESSMENT_QUESTIONS.length) * 100

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center mb-4">
          <CardTitle>Bilim sinashi</CardTitle>
          <span className="text-sm text-muted-foreground">
            {currentQuestion + 1}/{ASSESSMENT_QUESTIONS.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">{question.question}</h3>

          <RadioGroup value={selectedAnswers[currentQuestion]?.toString() ?? ""}>
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem
                    value={index.toString()}
                    id={`option-${index}`}
                    onClick={() => handleSelectAnswer(index)}
                  />
                  <Label htmlFor={`option-${index}`} className="cursor-pointer flex-1">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>

        <div className="flex gap-2 justify-between">
          <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
            Orqaga
          </Button>

          {currentQuestion === ASSESSMENT_QUESTIONS.length - 1 ? (
            <Button onClick={handleSubmit}>Tugatish</Button>
          ) : (
            <Button onClick={handleNext}>Keyingi</Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
