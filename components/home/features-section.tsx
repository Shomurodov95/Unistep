import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function FeaturesSection() {
  const features = [
    {
      icon: "📚",
      title: "Video darslar",
      description: "Malakali ustozlar tomonidan yozib olingan video darslar orqali fanlarni chuqur o'rganing.",
    },
    {
      icon: "🏛️",
      title: "Universitetlar bazasi",
      description: "O'zbekistondagi davlat va xususiy universitetlar haqida to'liq va ishonchli ma'lumotlar.",
    },
    {
      icon: "🧪",
      title: "Interaktiv testlar",
      description: "O'quvchi onlayn ta'lim olish bilan birga o'z darajasini bilib borishi mumkin.",
    },
    {
      icon: "👥",
      title: "Maxsus tayyorlov kurslari",
      description: "10-11-sinf o'quvchilari uchun maxsus universitetga tayyorlov kurslari.",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Nima uchun UNISTEP?</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Zamonaviy ta'lim texnologiyalari va tajribali o'qituvchilar yordamida muvaffaqiyatga erishing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
