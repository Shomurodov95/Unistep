"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertCircle, BookOpen } from "lucide-react"

interface Subject {
  id: string
  name: string
  description: string
  icon: string
  required: boolean
  questionCount: number
}

const subjects: Subject[] = [
  {
    id: "matematika",
    name: "Matematika",
    description: "Algebra, geometriya va matematik analiz",
    icon: "📐",
    required: true,
    questionCount: 15,
  },
  {
    id: "ona-tili",
    name: "Ona tili",
    description: "O'zbek tili va adabiyot",
    icon: "📚",
    required: true,
    questionCount: 15,
  },
  {
    id: "tarix",
    name: "O'zbekiston tarixi",
    description: "Milliy tarix va madaniyat",
    icon: "🏛️",
    required: true,
    questionCount: 15,
  },
  {
    id: "fizika",
    name: "Fizika",
    description: "Mexanika, termodinamika, elektr",
    icon: "⚡",
    required: false,
    questionCount: 30,
  },
  {
    id: "kimyo",
    name: "Kimyo",
    description: "Noorganik va organik kimyo",
    icon: "🧪",
    required: false,
    questionCount: 30,
  },
  {
    id: "biologiya",
    name: "Biologiya",
    description: "Umumiy biologiya va anatomiya",
    icon: "🧬",
    required: false,
    questionCount: 30,
  },
  {
    id: "geografiya",
    name: "Geografiya",
    description: "Fizik va iqtisodiy geografiya",
    icon: "🌍",
    required: false,
    questionCount: 30,
  },
  {
    id: "huquq",
    name: "Huquq",
    description: "Konstitutsiya va fuqarolik huquqi",
    icon: "⚖️",
    required: false,
    questionCount: 30,
  },
]

interface SubjectSelectorProps {
  onStartTest: (selectedSubjects: string[]) => void
}

export function SubjectSelector({ onStartTest }: SubjectSelectorProps) {
  const [selectedOptional, setSelectedOptional] = useState<string[]>([])

  const requiredSubjects = subjects.filter((s) => s.required)
  const optionalSubjects = subjects.filter((s) => !s.required)

  const handleOptionalChange = (subjectId: string, checked: boolean) => {
    if (checked) {
      if (selectedOptional.length < 2) {
        setSelectedOptional([...selectedOptional, subjectId])
      }
    } else {
      setSelectedOptional(selectedOptional.filter((id) => id !== subjectId))
    }
  }

  const handleStartTest = () => {
    const allSelected = [...requiredSubjects.map((s) => s.id), ...selectedOptional]
    onStartTest(allSelected)
  }

  const totalQuestions =
    requiredSubjects.reduce((sum, s) => sum + s.questionCount, 0) +
    selectedOptional.reduce((sum, id) => {
      const subject = subjects.find((s) => s.id === id)
      return sum + (subject?.questionCount || 0)
    }, 0)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BookOpen className="h-5 w-5" />
            <span>BMBA Test Fanlarini Tanlash</span>
          </CardTitle>
          <CardDescription>
            Majburiy fanlardan 15 tadan, ixtiyoriy fanlardan 30 tadan savol beriladi. Jami 3 soat vaqt beriladi.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Required Subjects */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Majburiy fanlar</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {requiredSubjects.map((subject) => (
                <Card key={subject.id} className="border-primary/20 bg-primary/5">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{subject.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-medium">{subject.name}</h4>
                        <p className="text-xs text-muted-foreground">{subject.description}</p>
                        <Badge variant="secondary" className="mt-1 text-xs">
                          {subject.questionCount} savol
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Optional Subjects */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">Ixtiyoriy fanlar</h3>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <AlertCircle className="h-4 w-4" />
                <span>2 ta fan tanlang</span>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {optionalSubjects.map((subject) => (
                <Card
                  key={subject.id}
                  className={`cursor-pointer transition-all ${
                    selectedOptional.includes(subject.id) ? "border-primary bg-primary/5" : "hover:border-primary/50"
                  }`}
                  onClick={() => handleOptionalChange(subject.id, !selectedOptional.includes(subject.id))}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        checked={selectedOptional.includes(subject.id)}
                        disabled={!selectedOptional.includes(subject.id) && selectedOptional.length >= 2}
                        onChange={(checked) => handleOptionalChange(subject.id, checked)}
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-xl">{subject.icon}</span>
                          <h4 className="font-medium">{subject.name}</h4>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{subject.description}</p>
                        <Badge variant="outline" className="text-xs">
                          {subject.questionCount} savol
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Test Summary */}
          <Card className="bg-muted/30">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">{totalQuestions}</div>
                  <div className="text-xs text-muted-foreground">Jami savollar</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">3</div>
                  <div className="text-xs text-muted-foreground">Soat vaqt</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">{3 + selectedOptional.length}</div>
                  <div className="text-xs text-muted-foreground">Tanlangan fanlar</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">189.4</div>
                  <div className="text-xs text-muted-foreground">Maksimal ball</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Start Button */}
          <Button onClick={handleStartTest} disabled={selectedOptional.length !== 2} className="w-full" size="lg">
            {selectedOptional.length !== 2 ? `${2 - selectedOptional.length} ta fan tanlang` : "Testni boshlash"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
