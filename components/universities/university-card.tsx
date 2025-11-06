import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Users, GraduationCap, ExternalLink } from "lucide-react"

interface University {
  id: string
  name: string
  type: "davlat" | "xususiy"
  location: string
  languages: string[]
  directions: string[]
  minScore: number
  maxScore: number
  quota: number
  description: string
  website?: string
}

interface UniversityCardProps {
  university: University
}

export function UniversityCard({ university }: UniversityCardProps) {
  const getLanguageLabel = (lang: string) => {
    const labels = {
      uzb: "O'zbek",
      rus: "Rus",
      eng: "Ingliz",
      kaz: "Qozoq",
    }
    return labels[lang as keyof typeof labels] || lang
  }

  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-lg leading-tight">{university.name}</CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant={university.type === "davlat" ? "default" : "secondary"}>{university.type}</Badge>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-1 h-3 w-3" />
                {university.location}
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">{university.description}</p>

        {/* Languages */}
        <div>
          <h4 className="text-sm font-medium mb-2">Ta'lim tillari:</h4>
          <div className="flex flex-wrap gap-1">
            {university.languages.map((lang) => (
              <Badge key={lang} variant="outline" className="text-xs">
                {getLanguageLabel(lang)}
              </Badge>
            ))}
          </div>
        </div>

        {/* Directions */}
        <div>
          <h4 className="text-sm font-medium mb-2">Yo'nalishlar:</h4>
          <div className="flex flex-wrap gap-1">
            {university.directions.slice(0, 3).map((direction) => (
              <Badge key={direction} variant="outline" className="text-xs">
                {direction}
              </Badge>
            ))}
            {university.directions.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{university.directions.length - 3} ko'proq
              </Badge>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-2 border-t">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-sm font-medium">
              <GraduationCap className="h-4 w-4" />
              {university.minScore}-{university.maxScore}
            </div>
            <div className="text-xs text-muted-foreground">Ball oralig'i</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-sm font-medium">
              <Users className="h-4 w-4" />
              {university.quota}
            </div>
            <div className="text-xs text-muted-foreground">Yillik kvota</div>
          </div>
        </div>

        {university.website && (
          <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
            <a href={university.website} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Rasmiy sayt
            </a>
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
