"use client"

import { useState } from "react"
import { AuthProvider } from "@/components/auth/auth-provider"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { TeacherCard } from "@/components/teachers/teacher-card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

// Mock teachers data
const teachers = [
  {
    id: "1",
    name: "Aziza Karimova",
    title: "Matematika fani bo'yicha katta o'qituvchi",
    subjects: ["Matematika", "Algebra", "Geometriya"],
    experience: 15,
    rating: 4.9,
    studentsCount: 2500,
    description:
      "15 yillik tajribaga ega matematika o'qituvchisi. Minglab o'quvchini universitetga tayyorlagan. Murakkab mavzularni oddiy tilda tushuntirish mahorati bilan mashhur.",
    achievements: [
      "Eng yaxshi o'qituvchi 2023",
      "1000+ o'quvchi universitetga kirdi",
      "Matematika olimpiadasi murabbiysi",
    ],
  },
  {
    id: "2",
    name: "Bobur Rahmonov",
    title: "Fizika fani mutaxassisi",
    subjects: ["Fizika", "Mexanika", "Elektr"],
    experience: 12,
    rating: 4.8,
    studentsCount: 1800,
    description:
      "Fizika fanini amaliy misollar orqali o'rgatish bo'yicha tajribali mutaxassis. Zamonaviy o'qitish metodlarini qo'llaydi.",
    achievements: ["Fizika olimpiadasi g'olibi", "Innovatsion o'qitish usullari", "500+ muvaffaqiyatli bitiruvchi"],
  },
  {
    id: "3",
    name: "Dilnoza Toshmatova",
    title: "Ona tili va adabiyot o'qituvchisi",
    subjects: ["Ona tili", "Adabiyot", "Til madaniyati"],
    experience: 18,
    rating: 4.9,
    studentsCount: 3200,
    description:
      "O'zbek tili va adabiyoti bo'yicha chuqur bilimga ega. O'quvchilarning til madaniyatini rivojlantirishga alohida e'tibor beradi.",
    achievements: [
      "Adabiyot tanlovlari hakam a'zosi",
      "Til madaniyati bo'yicha kitob muallifi",
      "Respublika miqyosidagi seminar rahbari",
    ],
  },
  {
    id: "4",
    name: "Jasur Abdullayev",
    title: "Kimyo fani o'qituvchisi",
    subjects: ["Kimyo", "Organik kimyo", "Noorganik kimyo"],
    experience: 10,
    rating: 4.7,
    studentsCount: 1500,
    description:
      "Kimyo fanini laboratoriya ishlari orqali o'rgatishda ixtisoslashgan. Amaliy tajribalar va eksperimentlar orqali bilim beradi.",
    achievements: [
      "Yosh olim mukofoti",
      "Kimyo laboratoriyasi yaratuvchisi",
      "300+ tibbiyot fakultetiga kirgan o'quvchi",
    ],
  },
  {
    id: "5",
    name: "Malika Ismoilova",
    title: "Biologiya fani mutaxassisi",
    subjects: ["Biologiya", "Botanika", "Zoologiya"],
    experience: 14,
    rating: 4.8,
    studentsCount: 2100,
    description:
      "Biologiya fanini tabiat bilan bog'lab o'rgatish usullarida tajribali. Ekskursiyalar va amaliy mashg'ulotlar tashkil etadi.",
    achievements: [
      "Ekologiya loyihalari rahbari",
      "Biologiya olimpiadasi murabbiysi",
      "Tabiatni muhofaza qilish faoli",
    ],
  },
  {
    id: "6",
    name: "Otabek Normatov",
    title: "Tarix fani o'qituvchisi",
    subjects: ["Tarix", "O'zbekiston tarixi", "Jahon tarixi"],
    experience: 16,
    rating: 4.6,
    studentsCount: 1900,
    description:
      "Tarixiy voqealarni qiziqarli hikoyalar shaklida bayon etish mahoratiga ega. O'quvchilarning tarixga qiziqishini oshiradi.",
    achievements: ["Tarix muzeyi hamkori", "Tarixiy tadqiqotlar muallifi", "Milliy qadriyatlar targ'ibotchisi"],
  },
]

const subjects = ["Barchasi", "Matematika", "Fizika", "Kimyo", "Biologiya", "Ona tili", "Tarix"]

export default function TeachersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("Barchasi")

  const filteredTeachers = teachers.filter((teacher) => {
    const matchesSearch =
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSubject = selectedSubject === "Barchasi" || teacher.subjects.includes(selectedSubject)
    return matchesSearch && matchesSubject
  })

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-8">
            <div className="space-y-8">
              {/* Page Header */}
              <div className="text-center space-y-4">
                <h1 className="text-3xl lg:text-4xl font-bold">O'qituvchilar</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Tajribali va malakali o'qituvchilar bilan tanishing. Har bir o'qituvchi o'z sohasida mutaxassis.
                </p>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="O'qituvchi nomini qidiring..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Fan tanlang" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Teachers Grid */}
              {filteredTeachers.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTeachers.map((teacher) => (
                    <TeacherCard key={teacher.id} teacher={teacher} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Qidiruv shartlariga mos o'qituvchi topilmadi.</p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedSubject("Barchasi")
                    }}
                    className="mt-4 bg-transparent"
                  >
                    Filtrlarni tozalash
                  </Button>
                </div>
              )}

              {/* Stats Section */}
              <div className="bg-muted/30 rounded-lg p-8 text-center">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-primary">50+</div>
                    <div className="text-sm text-muted-foreground">Tajribali o'qituvchi</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">15+</div>
                    <div className="text-sm text-muted-foreground">O'rtacha tajriba</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">4.8</div>
                    <div className="text-sm text-muted-foreground">O'rtacha reyting</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">25K+</div>
                    <div className="text-sm text-muted-foreground">O'qitilgan o'quvchilar</div>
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
