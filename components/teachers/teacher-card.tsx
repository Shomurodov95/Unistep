import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star, BookOpen, Users, Award } from "lucide-react"

interface Teacher {
  id: string
  name: string
  title: string
  subjects: string[]
  experience: number
  rating: number
  studentsCount: number
  description: string
  achievements: string[]
  imageUrl?: string
}

interface TeacherCardProps {
  teacher: Teacher
}

export function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader className="text-center">
        <Avatar className="w-20 h-20 mx-auto mb-4">
          <AvatarFallback className="text-lg bg-primary/10 text-primary">
            {teacher.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="text-lg">{teacher.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{teacher.title}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Subjects */}
        <div>
          <h4 className="text-sm font-medium mb-2">Fanlar:</h4>
          <div className="flex flex-wrap gap-1">
            {teacher.subjects.map((subject) => (
              <Badge key={subject} variant="outline" className="text-xs">
                {subject}
              </Badge>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="flex items-center justify-center space-x-1">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="text-sm font-medium">{teacher.rating}</span>
            </div>
            <div className="text-xs text-muted-foreground">Reyting</div>
          </div>
          <div>
            <div className="flex items-center justify-center space-x-1">
              <BookOpen className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{teacher.experience}</span>
            </div>
            <div className="text-xs text-muted-foreground">Yil tajriba</div>
          </div>
          <div>
            <div className="flex items-center justify-center space-x-1">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{teacher.studentsCount}+</span>
            </div>
            <div className="text-xs text-muted-foreground">O'quvchi</div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-3">{teacher.description}</p>

        {/* Achievements */}
        {teacher.achievements.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-2 flex items-center">
              <Award className="h-4 w-4 mr-1" />
              Yutuqlar:
            </h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              {teacher.achievements.slice(0, 2).map((achievement, index) => (
                <li key={index} className="flex items-start">
                  <span className="w-1 h-1 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                  {achievement}
                </li>
              ))}
              {teacher.achievements.length > 2 && (
                <li className="text-primary text-xs">+{teacher.achievements.length - 2} ko'proq</li>
              )}
            </ul>
          </div>
        )}

        <Button variant="outline" className="w-full bg-transparent">
          Profil ko'rish
        </Button>
      </CardContent>
    </Card>
  )
}
