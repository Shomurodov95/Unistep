"use client"

import { AuthProvider } from "@/components/auth/auth-provider"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { SubjectCard } from "@/components/subjects/subject-card"

// Mock data for subjects
const subjects = [
  {
    id: "matematika",
    name: "Matematika",
    description:
      "Algebra, geometriya va matematik analiz bo'yicha to'liq kurs. Asosiy formulalar va masala yechish usullari.",
    icon: "📐",
    videoCount: 120,
    duration: "45 soat",
    difficulty: "O'rta" as const,
    studentsCount: 5420,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: "ona-tili",
    name: "Ona tili",
    description: "O'zbek tili grammatikasi, adabiyot va til madaniyati. Imlo va tinish belgilari qoidalari.",
    icon: "📚",
    videoCount: 85,
    duration: "32 soat",
    difficulty: "Oson" as const,
    studentsCount: 4230,
    color: "bg-green-100 text-green-600",
  },
  {
    id: "tarix",
    name: "Tarix",
    description: "O'zbekiston va jahon tarixi. Muhim voqealar, shaxslar va sanalar bo'yicha to'liq ma'lumot.",
    icon: "🏛️",
    videoCount: 95,
    duration: "38 soat",
    difficulty: "O'rta" as const,
    studentsCount: 3150,
    color: "bg-amber-100 text-amber-600",
  },
  {
    id: "fizika",
    name: "Fizika",
    description: "Mexanika, termodinamika, elektr va optika bo'limlari. Nazariy bilim va amaliy masalalar.",
    icon: "⚡",
    videoCount: 110,
    duration: "42 soat",
    difficulty: "Qiyin" as const,
    studentsCount: 2890,
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: "kimyo",
    name: "Kimyo",
    description: "Noorganik va organik kimyo asoslari. Kimyoviy reaksiyalar va moddalar xossalari.",
    icon: "🧪",
    videoCount: 88,
    duration: "35 soat",
    difficulty: "Qiyin" as const,
    studentsCount: 2340,
    color: "bg-red-100 text-red-600",
  },
  {
    id: "huquq",
    name: "Huquq",
    description: "Konstitutsiya huquqi, fuqarolik huquqi va jinoyat huquqi asoslari.",
    icon: "⚖️",
    videoCount: 65,
    duration: "28 soat",
    difficulty: "O'rta" as const,
    studentsCount: 1980,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    id: "geografiya",
    name: "Geografiya",
    description: "Fizik va iqtisodiy geografiya. O'zbekiston va dunyo mamlakatlarining geografiyasi.",
    icon: "🌍",
    videoCount: 75,
    duration: "30 soat",
    difficulty: "Oson" as const,
    studentsCount: 2760,
    color: "bg-teal-100 text-teal-600",
  },
  {
    id: "biologiya",
    name: "Biologiya",
    description: "Umumiy biologiya, botanika, zoologiya va inson anatomiyasi bo'yicha to'liq kurs.",
    icon: "🧬",
    videoCount: 92,
    duration: "37 soat",
    difficulty: "O'rta" as const,
    studentsCount: 3420,
    color: "bg-emerald-100 text-emerald-600",
  },
]

export default function SubjectsPage() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-8">
            <div className="space-y-8">
              {/* Page Header */}
              <div className="text-center space-y-4">
                <h1 className="text-3xl lg:text-4xl font-bold">Fanlar</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Maktab fanlarini chuqur o'rganing. Har bir fan bo'yicha video darslar, amaliy mashqlar va testlar.
                </p>
              </div>

              {/* Subjects Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {subjects.map((subject) => (
                  <SubjectCard key={subject.id} subject={subject} />
                ))}
              </div>

              {/* Stats Section */}
              <div className="bg-muted/30 rounded-lg p-8 text-center">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-primary">1000+</div>
                    <div className="text-sm text-muted-foreground">Video darslar</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">25K+</div>
                    <div className="text-sm text-muted-foreground">Faol o'quvchilar</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">95%</div>
                    <div className="text-sm text-muted-foreground">Muvaffaqiyat darajasi</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
