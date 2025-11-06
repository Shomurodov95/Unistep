"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"

export default function DashboardPage() {
  const { user, subjectProgress } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/auth")
    }
  }, [user, router])

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen">Yuklanmoqda...</div>
  }

  const chartData = subjectProgress.map((p) => ({
    name: p.subjectName.substring(0, 8),
    baho: p.averageScore,
    videolar: (p.videosWatched / p.totalVideos) * 100,
  }))

  const totalProgress =
    subjectProgress.length > 0
      ? subjectProgress.reduce((sum, p) => sum + (p.videosWatched / p.totalVideos) * 100, 0) / subjectProgress.length
      : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Statistika Paneli</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Jami fanlar</p>
              <p className="text-3xl font-bold text-purple-600">{subjectProgress.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">O'rtacha baho</p>
              <p className="text-3xl font-bold text-purple-600">
                {subjectProgress.length > 0
                  ? (subjectProgress.reduce((sum, p) => sum + p.averageScore, 0) / subjectProgress.length).toFixed(1)
                  : 0}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Umumiy taraqqiyot</p>
              <p className="text-3xl font-bold text-purple-600">{Math.round(totalProgress)}%</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Tugatilgan testlar</p>
              <p className="text-3xl font-bold text-purple-600">
                {subjectProgress.reduce((sum, p) => sum + p.testsCompleted, 0)}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Fanlar bo'yicha baholash</CardTitle>
            </CardHeader>
            <CardContent>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="baho" fill="#8b5cf6" name="Baho" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted-foreground">Ma'lumot yo'q</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Taraqqiyot trenadi</CardTitle>
            </CardHeader>
            <CardContent>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="videolar" stroke="#8b5cf6" name="Video taraqqiyoti %" />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted-foreground">Ma'lumot yo'q</p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
