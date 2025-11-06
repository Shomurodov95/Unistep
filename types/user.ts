export interface UserProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  grade: number // 10-11
  school: string
  knowledgeLevel: "beginner" | "intermediate" | "advanced" | null
  enrolledSubjects: string[]
  createdAt: Date
  updatedAt: Date
}

export interface SubjectProgress {
  subjectId: string
  subjectName: string
  videosWatched: number
  totalVideos: number
  testsCompleted: number
  averageScore: number
  lastAccessedAt: Date
  courseStartDate: Date
  courseEndDate: Date
  courseLimit: number // days
  daysRemaining: number
}

export interface PaymentInfo {
  id: string
  userId: string
  amount: number
  currency: string
  status: "pending" | "completed" | "failed"
  paymentDate: Date
  nextPaymentDate: Date
  courseId: string
  courseName: string
}

export interface KnowledgeAssessment {
  id: string
  userId: string
  score: number
  totalQuestions: number
  level: "beginner" | "intermediate" | "advanced"
  completedAt: Date
}
