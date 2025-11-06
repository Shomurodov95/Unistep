import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                Bilimga hamma uchun <span className="text-primary">yo'l ochiq</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">
                UNISTEP bilan maktab fanlarini o'rganing, universitetga tayyorlaning va kelajagingizni quring. Malakali
                o'qituvchilar, interaktiv testlar va to'liq universitetlar bazasi.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/subjects">
                  <span className="mr-2">📚</span>
                  Fanlarni o'rganish
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/bmba">
                  <span className="mr-2">▶️</span>
                  BMBA testini boshlash
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Video darslar</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Universitetlar</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">O'quvchilar</div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/20">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">O'quv jarayoni</h3>
                    <span className="text-primary">📈</span>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-primary rounded-full" />
                      <span className="text-sm">Video darslarni tomosha qiling</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-primary/60 rounded-full" />
                      <span className="text-sm">Interaktiv testlarni ishlang</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-primary/30 rounded-full" />
                      <span className="text-sm">Universitetni tanlang</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-primary/20">
                    <div className="flex items-center space-x-2">
                      <span className="text-primary">👥</span>
                      <span className="text-sm text-muted-foreground">Minglab o'quvchi bilan birga o'rganing</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
