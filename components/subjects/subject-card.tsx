import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Play, Clock, Users } from "lucide-react"
import Link from "next/link"

interface Subject {
  id: string
  name: string
  description: string
  icon: string
  videoCount: number
  duration: string
  difficulty: "Oson" | "O'rta" | "Qiyin"
  studentsCount: number
  color: string
}

interface SubjectCardProps {
  subject: Subject
}

export function SubjectCard({ subject }: SubjectCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Oson":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "O'rta":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "Qiyin":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Card className="h-full hover:shadow-lg transition-all duration-300 group">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div
              className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${subject.color} group-hover:scale-110 transition-transform`}
            >
              {subject.icon}
            </div>
            <div>
              <CardTitle className="text-lg">{subject.name}</CardTitle>
              <Badge className={getDifficultyColor(subject.difficulty)} variant="secondary">
                {subject.difficulty}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <CardDescription className="text-sm leading-relaxed">{subject.description}</CardDescription>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="flex items-center space-x-1">
            <Play className="h-4 w-4 text-primary" />
            <span>{subject.videoCount} dars</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4 text-primary" />
            <span>{subject.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4 text-primary" />
            <span>{subject.studentsCount}+</span>
          </div>
        </div>

        <Button asChild className="w-full">
          <Link href={`/subjects/${subject.id}`}>
            <BookOpen className="mr-2 h-4 w-4" />
            O'rganishni boshlash
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
