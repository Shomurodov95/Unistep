"use client"

import { useState, useMemo } from "react"
import { AuthProvider } from "@/components/auth/auth-provider"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { UniversitySearch } from "@/components/universities/university-search"
import { UniversityCard } from "@/components/universities/university-card"

// Mock data for universities
const mockUniversities = [
  {
    id: "1",
    name: "Toshkent Davlat Iqtisodiyot Universiteti",
    type: "davlat" as const,
    location: "Toshkent",
    languages: ["uzb", "rus", "eng"],
    directions: ["iqtisodiyot", "moliya", "buxgalteriya"],
    minScore: 120.5,
    maxScore: 189.4,
    quota: 2500,
    description:
      "O'zbekistonning eng yirik iqtisodiy ta'lim muassasasi. Zamonaviy ta'lim dasturlari va tajribali professor-o'qituvchilar jamoasi.",
    website: "https://tsue.uz",
  },
  {
    id: "2",
    name: "Toshkent Axborot Texnologiyalari Universiteti",
    type: "davlat" as const,
    location: "Toshkent",
    languages: ["uzb", "rus", "eng"],
    directions: ["it", "dasturlash", "kiberhavfsizlik"],
    minScore: 110.0,
    maxScore: 185.2,
    quota: 1800,
    description:
      "IT sohasida mutaxassislar tayyorlaydigan yetakchi universitet. Zamonaviy laboratoriyalar va amaliy loyihalar.",
    website: "https://tuit.uz",
  },
  {
    id: "3",
    name: "Toshkent Tibbiyot Akademiyasi",
    type: "davlat" as const,
    location: "Toshkent",
    languages: ["uzb", "rus"],
    directions: ["tibbiyot", "stomatologiya", "farmatsiya"],
    minScore: 140.0,
    maxScore: 189.4,
    quota: 1200,
    description: "O'zbekistondagi eng qadimiy tibbiyot ta'lim muassasasi. Yuqori malakali shifokorlar tayyorlaydi.",
    website: "https://tma.uz",
  },
  {
    id: "4",
    name: "Westminster International University",
    type: "xususiy" as const,
    location: "Toshkent",
    languages: ["eng", "uzb"],
    directions: ["biznes", "it", "moliya"],
    minScore: 90.0,
    maxScore: 160.0,
    quota: 800,
    description:
      "Xalqaro standartlarda ta'lim beruvchi xususiy universitet. Ingliz tilida ta'lim va xalqaro sertifikatlar.",
    website: "https://wiut.uz",
  },
  {
    id: "5",
    name: "Samarqand Davlat Universiteti",
    type: "davlat" as const,
    location: "Samarqand",
    languages: ["uzb", "rus"],
    directions: ["tarix", "filologiya", "pedagogika"],
    minScore: 100.0,
    maxScore: 170.0,
    quota: 2000,
    description:
      "O'zbekistonning eng qadimiy universitetlaridan biri. Gumanitar fanlar bo'yicha kuchli an'analarga ega.",
    website: "https://samdu.uz",
  },
]

interface SearchFilters {
  name: string
  language: string
  direction: string
  scoreRange: number[]
}

export default function UniversitiesPage() {
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    name: "",
    language: "",
    direction: "",
    scoreRange: [56.7, 189.4],
  })

  const filteredUniversities = useMemo(() => {
    return mockUniversities.filter((university) => {
      // Name filter
      if (searchFilters.name && !university.name.toLowerCase().includes(searchFilters.name.toLowerCase())) {
        return false
      }

      // Language filter
      if (searchFilters.language && !university.languages.includes(searchFilters.language)) {
        return false
      }

      // Direction filter
      if (searchFilters.direction && !university.directions.includes(searchFilters.direction)) {
        return false
      }

      // Score range filter
      const [minRange, maxRange] = searchFilters.scoreRange
      if (university.maxScore < minRange || university.minScore > maxRange) {
        return false
      }

      return true
    })
  }, [searchFilters])

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-8">
            <div className="space-y-8">
              {/* Page Header */}
              <div className="text-center space-y-4">
                <h1 className="text-3xl lg:text-4xl font-bold">Universitetlar</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  O'zbekistondagi davlat va xususiy universitetlar haqida to'liq ma'lumot. O'zingizga mos universitetni
                  toping.
                </p>
              </div>

              {/* Search */}
              <UniversitySearch onSearch={setSearchFilters} />

              {/* Results */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">
                    Natijalar ({filteredUniversities.length} ta universitet topildi)
                  </h2>
                </div>

                {filteredUniversities.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredUniversities.map((university) => (
                      <UniversityCard key={university.id} university={university} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">Qidiruv shartlariga mos universitet topilmadi.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
