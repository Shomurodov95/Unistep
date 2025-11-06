import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">📚</span>
              </div>
              <span className="text-xl font-bold">UNISTEP</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Bilimga hamma uchun yo'l ochiq. Maktab o'quvchilari uchun zamonaviy ta'lim platformasi.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Tezkor havolalar</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/subjects" className="text-muted-foreground hover:text-foreground transition-colors">
                  Fanlar
                </Link>
              </li>
              <li>
                <Link href="/universities" className="text-muted-foreground hover:text-foreground transition-colors">
                  Universitetlar
                </Link>
              </li>
              <li>
                <Link href="/bmba" className="text-muted-foreground hover:text-foreground transition-colors">
                  BMBA Test
                </Link>
              </li>
              <li>
                <Link href="/teachers" className="text-muted-foreground hover:text-foreground transition-colors">
                  O'qituvchilar
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Yordam</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="text-muted-foreground hover:text-foreground transition-colors">
                  Yordam markazi
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Bog'lanish
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-foreground transition-colors">
                  Tez-tez so'raladigan savollar
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Huquqiy</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Maxfiylik siyosati
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Foydalanish shartlari
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2025 UNISTEP. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}
