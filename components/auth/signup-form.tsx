"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "./auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function SignupForm() {
  const [isSignup, setIsSignup] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [grade, setGrade] = useState("10")
  const [school, setSchool] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const { login, signup } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (isSignup) {
        await signup(email, password, firstName, lastName, Number.parseInt(grade), school)
        router.push("/knowledge-assessment")
      } else {
        await login(email, password)
        router.push("/profile")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xatolik yuz berdi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{isSignup ? "Ro'yxatdan o'tish" : "Kirish"}</CardTitle>
          <CardDescription>{isSignup ? "Yangi akkaunt yarating" : "Akkauntingizga kiring"}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <Input placeholder="Ism" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                  <Input
                    placeholder="Familiya"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
                <Input placeholder="Maktab nomi" value={school} onChange={(e) => setSchool(e.target.value)} required />
                <Select value={grade} onValueChange={setGrade}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sinf tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9">9-sinf</SelectItem>
                    <SelectItem value="10">10-sinf</SelectItem>
                    <SelectItem value="11">11-sinf</SelectItem>
                  </SelectContent>
                </Select>
              </>
            )}

            <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input
              type="password"
              placeholder="Parol"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Kutilmoqda..." : isSignup ? "Ro'yxatdan o'tish" : "Kirish"}
            </Button>

            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
              className="w-full text-sm text-purple-600 hover:text-purple-700"
            >
              {isSignup ? "Allaqachon akkauntim bor" : "Yangi akkaunt yaratish"}
            </button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
