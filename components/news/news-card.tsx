import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

interface NewsArticle {
  id: string
  title: string
  summary: string
  content: string
  category: string
  publishDate: string
  readTime: string
  imageUrl: string
  featured: boolean
}

interface NewsCardProps {
  article: NewsArticle
  variant?: "default" | "featured"
}

export function NewsCard({ article, variant = "default" }: NewsCardProps) {
  const isFeatured = variant === "featured" || article.featured

  return (
    <Card className={`h-full hover:shadow-lg transition-shadow ${isFeatured ? "md:col-span-2" : ""}`}>
      <div className={`${isFeatured ? "md:flex" : ""}`}>
        {/* Image */}
        <div className={`${isFeatured ? "md:w-1/2" : ""} relative`}>
          <div
            className={`${
              isFeatured ? "h-64 md:h-full" : "h-48"
            } bg-gradient-to-br from-primary/20 to-primary/5 rounded-t-lg ${
              isFeatured ? "md:rounded-l-lg md:rounded-tr-none" : ""
            } flex items-center justify-center`}
          >
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Rasm bu yerda ko'rsatiladi</p>
            </div>
          </div>
          {article.featured && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">Asosiy yangilik</Badge>
          )}
        </div>

        {/* Content */}
        <div className={`${isFeatured ? "md:w-1/2" : ""} flex flex-col`}>
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <Badge variant="outline">{article.category}</Badge>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{article.publishDate}</span>
              </div>
            </div>
            <CardTitle className={`${isFeatured ? "text-xl" : "text-lg"} leading-tight`}>{article.title}</CardTitle>
            <CardDescription className="line-clamp-3">{article.summary}</CardDescription>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{article.readTime} o'qish</span>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/news/${article.id}`}>
                  Batafsil
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </div>
      </div>
    </Card>
  )
}
