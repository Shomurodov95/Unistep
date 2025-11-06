"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Progress } from "@/components/ui/progress"

const SUBJECTS = [
  { id: "1", name: "Matematika", icon: "📐" },
  { id: "2", name: "Ona tili", icon: "📚" },
  { id: "3", name: "Tarix", icon: "🏛️" },
  { id: "4", name: "Fizika", icon: "⚛️" },
  { id: "5", name: "Kimyo", icon: "🧪" },
  { id: "6", name: "Huquq", icon: "⚖️" },
  { id: "7", name: "Geografiya", icon: "🌍" },
  { id: "8", name: "Biologiya", icon: "🔬" },
]

export default function ProfilePage() {
  const { user, subjectProgress, paymentInfo, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/auth")
    }
  }, [user, router])

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen">Yuklanmoqda...</div>
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                {user.firstName} {user.lastName}
              </h1>
              <p className="text-muted-foreground mt-2">
                {user.school} - {user.grade}-sinf
              </p>
              <p className="text-muted-foreground text-sm mt-1">{user.email}</p>
            </div>
            <Button onClick={handleLogout} variant="outline">
              Chiqish
            </Button>
          </div>

          {user.knowledgeLevel && (
            <Card className="bg-purple-50 border-purple-200">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">Bilim darajasi:</p>
                <p className="text-lg font-semibold text-purple-600">
                  {user.knowledgeLevel === "beginner" && "Boshlang'ich"}
                  {user.knowledgeLevel === "intermediate" && "O'rta"}
                  {user.knowledgeLevel === "advanced" && "Yuqori"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Fanlar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUBJECTS.map((subject) => {
              const progress = subjectProgress.find((p) => p.subjectId === subject.id)
              const progressPercent = progress ? (progress.videosWatched / progress.totalVideos) * 100 : 0
              return (
                <Card key={subject.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="text-4xl mb-2">{subject.icon}</div>
                    <h3 className="font-semibold text-foreground">{subject.name}</h3>
                    {progress ? (
                      <div className="mt-3 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Taraqqiyot</span>
                          <span className="font-semibold">{Math.round(progressPercent)}%</span>
                        </div>
                        <Progress value={progressPercent} className="h-2" />
                        <div className="text-xs text-muted-foreground">
                          <p>
                            Videolar: {progress.videosWatched}/{progress.totalVideos}
                          </p>
                          <p>Baho: {progress.averageScore.toFixed(1)}/100</p>
                          <p>Qolgan kun: {progress.daysRemaining}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground mt-3">Hali boshlangan emas</p>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">To'lovlar</h2>
          {paymentInfo.length > 0 ? (
            <div className="grid gap-4">
              {paymentInfo.map((payment, idx) => (
                <Card key={idx}>
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-foreground">{payment.courseName}</p>
                        <p className="text-sm text-muted-foreground">
                          To'langan: {new Date(payment.paymentDate).toLocaleDateString("uz-UZ")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Keyingi to'lov: {new Date(payment.nextPaymentDate).toLocaleDateString("uz-UZ")}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-purple-600">{payment.amount.toLocaleString()} so'm</p>
                        <p
                          className={`text-xs mt-1 ${payment.status === "completed" ? "text-green-600" : "text-red-600"}`}
                        >
                          {payment.status === "completed" ? "✓ Faol" : "Muddati tugagan"}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground">Hali to'lovlar yo'q</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
