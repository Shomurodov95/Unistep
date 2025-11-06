// ...existing code...
import type { ReactNode } from "react"
import "./globals.css"
import { AuthProvider } from "@/components/auth/auth-provider"

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="uz">
      <body className="font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.app'
    };
// ...existing code...