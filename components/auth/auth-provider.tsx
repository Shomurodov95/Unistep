"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import type { UserProfile, SubjectProgress, PaymentInfo, KnowledgeAssessment } from "@/types/user"

interface AuthContextType {
  user: UserProfile | null
  subjectProgress: SubjectProgress[]
  paymentInfo: PaymentInfo[]
  knowledgeAssessment: KnowledgeAssessment | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    grade: number,
    school: string,
  ) => Promise<void>
  logout: () => void
  updateUserProfile: (profile: Partial<UserProfile>) => void
  addSubjectProgress: (progress: SubjectProgress) => void
  updateSubjectProgress: (subjectId: string, progress: Partial<SubjectProgress>) => void
  addPaymentInfo: (payment: PaymentInfo) => void
  setKnowledgeAssessment: (assessment: KnowledgeAssessment) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [subjectProgress, setSubjectProgress] = useState<SubjectProgress[]>([])
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo[]>([])
  const [knowledgeAssessment, setKnowledgeAssessmentState] = useState<KnowledgeAssessment | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem("unistep_user")
    const savedProgress = localStorage.getItem("unistep_progress")
    const savedPayments = localStorage.getItem("unistep_payments")
    const savedAssessment = localStorage.getItem("unistep_assessment")

    if (savedUser) setUser(JSON.parse(savedUser))
    if (savedProgress) setSubjectProgress(JSON.parse(savedProgress))
    if (savedPayments) setPaymentInfo(JSON.parse(savedPayments))
    if (savedAssessment) setKnowledgeAssessmentState(JSON.parse(savedAssessment))
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const mockUser: UserProfile = {
      id: "1",
      email,
      firstName: email.split("@")[0],
      lastName: "Foydalanuvchi",
      grade: 10,
      school: "Tashkent Maktabi",
      knowledgeLevel: null,
      enrolledSubjects: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setUser(mockUser)
    localStorage.setItem("unistep_user", JSON.stringify(mockUser))
  }

  const signup = async (
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    grade: number,
    school: string,
  ) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const mockUser: UserProfile = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      firstName,
      lastName,
      grade,
      school,
      knowledgeLevel: null,
      enrolledSubjects: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setUser(mockUser)
    localStorage.setItem("unistep_user", JSON.stringify(mockUser))
  }

  const logout = () => {
    setUser(null)
    setSubjectProgress([])
    setPaymentInfo([])
    setKnowledgeAssessmentState(null)
    localStorage.removeItem("unistep_user")
    localStorage.removeItem("unistep_progress")
    localStorage.removeItem("unistep_payments")
    localStorage.removeItem("unistep_assessment")
  }

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    if (user) {
      const updated = { ...user, ...profile, updatedAt: new Date() }
      setUser(updated)
      localStorage.setItem("unistep_user", JSON.stringify(updated))
    }
  }

  const addSubjectProgress = (progress: SubjectProgress) => {
    const updated = [...subjectProgress, progress]
    setSubjectProgress(updated)
    localStorage.setItem("unistep_progress", JSON.stringify(updated))
  }

  const updateSubjectProgress = (subjectId: string, progress: Partial<SubjectProgress>) => {
    const updated = subjectProgress.map((p) => (p.subjectId === subjectId ? { ...p, ...progress } : p))
    setSubjectProgress(updated)
    localStorage.setItem("unistep_progress", JSON.stringify(updated))
  }

  const addPaymentInfo = (payment: PaymentInfo) => {
    const updated = [...paymentInfo, payment]
    setPaymentInfo(updated)
    localStorage.setItem("unistep_payments", JSON.stringify(updated))
  }

  const setKnowledgeAssessment = (assessment: KnowledgeAssessment) => {
    setKnowledgeAssessmentState(assessment)
    localStorage.setItem("unistep_assessment", JSON.stringify(assessment))
    if (user) {
      updateUserProfile({ knowledgeLevel: assessment.level })
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        subjectProgress,
        paymentInfo,
        knowledgeAssessment,
        loading,
        login,
        signup,
        logout,
        updateUserProfile,
        addSubjectProgress,
        updateSubjectProgress,
        addPaymentInfo,
        setKnowledgeAssessment,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
