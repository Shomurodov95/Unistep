"use client"

import { useState } from "react"
import { AuthProvider } from "@/components/auth/auth-provider"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { NewsCard } from "@/components/news/news-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

// Mock news data
const newsArticles = [
  {
    id: "1",
    title: "2025-yil uchun yangi ta'lim dasturlari e'lon qilindi",
    summary:
      "Oliy ta'lim vazirligi 2025-yil uchun yangilangan ta'lim dasturlarini tasdiqladi. Yangi dasturlarda zamonaviy texnologiyalar va amaliy ko'nikmalar ko'proq e'tibor berilgan.",
    content: "To'liq maqola matni...",
    category: "Ta'lim siyosati",
    publishDate: "2025-01-15",
    readTime: "5 daqiqa",
    imageUrl: "",
    featured: true,
  },
  {
    id: "2",
    title: "Universitetlarga kirish uchun yangi imtihon tizimi",
    summary:
      "2025-yildan boshlab universitetlarga kirish uchun yangi BMBA test tizimi joriy etiladi. Test savollar soni va baholash mezonlari o'zgartirildi.",
    content: "To'liq maqola matni...",
    category: "Imtihonlar",
    publishDate: "2025-01-12",
    readTime: "4 daqiqa",
    imageUrl: "",
    featured: false,
  },
  {
    id: "3",
    title: "Raqamli ta'lim platformalari rivojlanishi",
    summary:
      "O'zbekistonda raqamli ta'lim platformalari tez sur'atlar bilan rivojlanmoqda. Onlayn ta'lim imkoniyatlari kengaytirildi.",
    content: "To'liq maqola matni...",
    category: "Texnologiya",
    publishDate: "2025-01-10",
    readTime: "3 daqiqa",
    imageUrl: "",
    featured: false,
  },
  {
    id: "4",
    title: "Stipendiya dasturlari kengaytirildi",
    summary:
      "Iqtidorli talabalar uchun yangi stipendiya dasturlari ishga tushirildi. Grant miqdorlari oshirildi va qamrov kengaytirildi.",
    content: "To'liq maqola matni...",
    category: "Moliyaviy yordam",
    publishDate: "2025-01-08",
    readTime: "4 daqiqa",
    imageUrl: "",
    featured: false,
  },
  {
    id: "5",
    title: "Xalqaro hamkorlik dasturlari",
    summary: "O'zbekiston universitetlari xalqaro ta'lim muassasalari bilan hamkorlik dasturlarini kengaytirmoqda.",
    content: "To'liq maqola matni...",
    category: "Xalqaro aloqalar",
    publishDate: "2025-01-05",
    readTime: "6 daqiqa",
    imageUrl: "",
    featured: false,
  },
]

const categories = ["Barchasi", "Ta'lim siyosati", "Imtihonlar", "Texnologiya", "Moliyaviy yordam", "Xalqaro aloqalar"]

export default function NewsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Barchasi")

  const filteredArticles = newsArticles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "Barchasi" || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredArticle = filteredArticles.find((article) => article.featured)
  const regularArticles = filteredArticles.filter((article) => !article.featured)

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-8">
            <div className="space-y-8">
              {/* Page Header */}
              <div className="text-center space-y-4">
                <h1 className="text-3xl lg:text-4xl font-bold">Yangiliklar</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Oliy ta'limda bo'layotgan so'nggi yangiliklar va muhim e'lonlar bilan tanishing.
                </p>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Yangiliklar ichidan qidiring..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Kategoriya tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Featured Article */}
              {featuredArticle && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold">Asosiy yangilik</h2>
                  <NewsCard article={featuredArticle} variant="featured" />
                </div>
              )}

              {/* Regular Articles */}
              {regularArticles.length > 0 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold">Barcha yangiliklar</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {regularArticles.map((article) => (
                      <NewsCard key={article.id} article={article} />
                    ))}
                  </div>
                </div>
              )}

              {filteredArticles.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Qidiruv shartlariga mos yangilik topilmadi.</p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedCategory("Barchasi")
                    }}
                    className="mt-4 bg-transparent"
                  >
                    Filtrlarni tozalash
                  </Button>
                </div>
              )}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
