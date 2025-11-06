"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/components/auth/auth-provider"
import type { PaymentInfo } from "@/types/user"

interface PaymentFormProps {
  onPaymentComplete: () => void
}

export function PaymentForm({ onPaymentComplete }: PaymentFormProps) {
  const [courseId, setCourseId] = useState("")
  const [amount, setAmount] = useState("")
  const [loading, setLoading] = useState(false)
  const { user, addPaymentInfo } = useAuth()

  const courses = [
    { id: "math", name: "Matematika", price: 50000 },
    { id: "physics", name: "Fizika", price: 50000 },
    { id: "chemistry", name: "Kimyo", price: 50000 },
    { id: "biology", name: "Biologiya", price: 50000 },
    { id: "history", name: "Tarix", price: 40000 },
    { id: "geography", name: "Geografiya", price: 40000 },
    { id: "language", name: "O'zbek tili", price: 40000 },
    { id: "law", name: "Huquq", price: 45000 },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const selectedCourse = courses.find((c) => c.id === courseId)
      if (!selectedCourse || !user) return

      const today = new Date()
      const nextPaymentDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)

      const payment: PaymentInfo = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        amount: Number.parseInt(amount),
        currency: "UZS",
        status: "completed",
        paymentDate: today,
        nextPaymentDate,
        courseId: selectedCourse.id,
        courseName: selectedCourse.name,
      }

      addPaymentInfo(payment)
      onPaymentComplete()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Kurs uchun to'lov</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="course">Kurs tanlang</Label>
            <Select value={courseId} onValueChange={setCourseId}>
              <SelectTrigger id="course">
                <SelectValue placeholder="Kurs tanlang" />
              </SelectTrigger>
              <SelectContent>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.name} - {course.price.toLocaleString()} UZS
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Summa (UZS)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Summani kiriting"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading || !courseId || !amount}>
            {loading ? "Qayta ishlanyapti..." : "To'lovni amalga oshirish"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
