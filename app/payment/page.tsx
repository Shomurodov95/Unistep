"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

const COURSES = [
  { id: 1, name: "Matematika Kursı", price: 150000, duration: 30 },
  { id: 2, name: "Ona Tili Kursı", price: 120000, duration: 30 },
  { id: 3, name: "Tarix Kursı", price: 100000, duration: 30 },
  { id: 4, name: "Fizika Kursı", price: 150000, duration: 30 },
  { id: 5, name: "Kimyo Kursı", price: 140000, duration: 30 },
  { id: 6, name: "Biologiya Kursı", price: 130000, duration: 30 },
]

export default function PaymentPage() {
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null)
  const [cardNumber, setCardNumber] = useState("")
  const [loading, setLoading] = useState(false)
  const { user, addPaymentInfo, addSubjectProgress } = useAuth()
  const router = useRouter()

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen">Yuklanmoqda...</div>
  }

  const handlePayment = async () => {
    if (!selectedCourse || !cardNumber) {
      alert("Iltimos, kurs va karta raqamini kiriting")
      return
    }

    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const course = COURSES.find((c) => c.id === selectedCourse)
    if (course) {
      const paymentDate = new Date()
      const nextPaymentDate = new Date(paymentDate.getTime() + 30 * 24 * 60 * 60 * 1000)

      addPaymentInfo({
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        amount: course.price,
        currency: "UZS",
        status: "completed",
        paymentDate,
        nextPaymentDate,
        courseId: course.id.toString(),
        courseName: course.name,
      })

      addSubjectProgress({
        subjectId: course.id.toString(),
        subjectName: course.name,
        videosWatched: 0,
        totalVideos: 20,
        testsCompleted: 0,
        averageScore: 0,
        lastAccessedAt: new Date(),
        courseStartDate: paymentDate,
        courseEndDate: nextPaymentDate,
        courseLimit: 30,
        daysRemaining: 30,
      })

      alert("To'lov muvaffaqiyatli amalga oshirildi!")
      router.push("/profile")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Kurslar va To'lovlar</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {COURSES.map((course) => (
            <Card
              key={course.id}
              className={`cursor-pointer transition-all ${selectedCourse === course.id ? "ring-2 ring-purple-600" : ""}`}
              onClick={() => setSelectedCourse(course.id)}
            >
              <CardContent className="pt-6">
                <h3 className="font-semibold text-lg mb-2">{course.name}</h3>
                <p className="text-muted-foreground mb-4">Davomiyligi: {course.duration} kun</p>
                <p className="text-2xl font-bold text-purple-600">{course.price.toLocaleString()} so'm</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {selectedCourse && (
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>To'lov ma'lumotlari</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Karta raqami</label>
                <Input
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                  maxLength="16"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">MM/YY</label>
                  <Input placeholder="12/25" />
                </div>
                <div>
                  <label className="text-sm font-medium">CVV</label>
                  <Input placeholder="123" type="password" maxLength="3" />
                </div>
              </div>

              <Button onClick={handlePayment} className="w-full" disabled={loading}>
                {loading ? "Kutilmoqda..." : "To'lovni amalga oshirish"}
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
      <Footer />
    </div>
  )
}
