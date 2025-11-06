"use client"

import { useState } from "react"
import { AuthProvider } from "@/components/auth/auth-provider"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { VideoPlayer } from "@/components/subjects/video-player"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, BookOpen, Play, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

// Mock data for subject details
const subjectData = {
  matematika: {
    name: "Matematika",
    description: "Algebra, geometriya va matematik analiz bo'yicha to'liq kurs",
    icon: "📐",
    lessons: [
      {
        id: "1",
        title: "Sonlar nazariyasi asoslari",
        duration: "25:30",
        description: "Natural sonlar, butun sonlar va ratsional sonlar haqida asosiy tushunchalar.",
        videoUrl: "",
        completed: true,
      },
      {
        id: "2",
        title: "Algebraik ifodalar",
        duration: "32:15",
        description: "Algebraik ifodalarni soddalashtirish va hisoblash usullari.",
        videoUrl: "",
        completed: true,
      },
      {
        id: "3",
        title: "Tenglamalar va tengsizliklar",
        duration: "28:45",
        description: "Chiziqli va kvadrat tenglamalarni yechish usullari.",
        videoUrl: "",
        completed: false,
      },
      {
        id: "4",
        title: "Funksiyalar va grafiklar",
        duration: "35:20",
        description: "Funksiya tushunchasi va turli funksiyalarning grafiklari.",
        videoUrl: "",
        completed: false,
      },
    ],
  },
}

export default function SubjectDetailPage({ params }: { params: { id: string } }) {
  const subject = subjectData[params.id as keyof typeof subjectData]
  const [selectedLesson, setSelectedLesson] = useState(subject?.lessons[0])
  const [completedLessons, setCompletedLessons] = useState<string[]>(
    subject?.lessons.filter((l) => l.completed).map((l) => l.id) || [],
  )

  if (!subject) {
    return (
      <AuthProvider>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Fan topilmadi</h1>
              <Button asChild>
                <Link href="/subjects">Fanlar ro'yxatiga qaytish</Link>
              </Button>
            </div>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    )
  }

  const handleLessonComplete = (lessonId: string) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId])
    }
  }

  const progress = (completedLessons.length / subject.lessons.length) * 100

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-8">
            <div className="space-y-6">
              {/* Breadcrumb */}
              <div className="flex items-center space-x-2 text-sm">
                <Link href="/subjects" className="flex items-center text-muted-foreground hover:text-foreground">
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Fanlar
                </Link>
                <span className="text-muted-foreground">/</span>
                <span className="font-medium">{subject.name}</span>
              </div>

              {/* Subject Header */}
              <div className="flex items-start justify-between">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-2xl">
                      {subject.icon}
                    </div>
                    <div>
                      <h1 className="text-3xl font-bold">{subject.name}</h1>
                      <p className="text-muted-foreground">{subject.description}</p>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Jarayon</span>
                      <span>
                        {completedLessons.length}/{subject.lessons.length} dars tugallangan
                      </span>
                    </div>
                    <Progress value={progress} className="w-full max-w-md" />
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Video Player */}
                <div className="lg:col-span-2">
                  {selectedLesson && (
                    <VideoPlayer
                      lesson={{
                        ...selectedLesson,
                        completed: completedLessons.includes(selectedLesson.id),
                      }}
                      onComplete={handleLessonComplete}
                    />
                  )}
                </div>

                {/* Lessons List */}
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <BookOpen className="h-5 w-5" />
                        <span>Darslar ro'yxati</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {subject.lessons.map((lesson, index) => (
                        <Button
                          key={lesson.id}
                          variant={selectedLesson?.id === lesson.id ? "default" : "ghost"}
                          className="w-full justify-start h-auto p-3"
                          onClick={() => setSelectedLesson(lesson)}
                        >
                          <div className="flex items-start space-x-3 w-full">
                            <div className="flex-shrink-0 mt-1">
                              {completedLessons.includes(lesson.id) ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              ) : (
                                <Play className="h-4 w-4" />
                              )}
                            </div>
                            <div className="flex-1 text-left space-y-1">
                              <div className="font-medium text-sm leading-tight">{lesson.title}</div>
                              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>{lesson.duration}</span>
                                {completedLessons.includes(lesson.id) && (
                                  <Badge variant="secondary" className="text-xs">
                                    Tugallangan
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </Button>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
