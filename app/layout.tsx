import type React from "react"
import "./globals.css"
import { initDatabase } from "@/lib/db"

initDatabase().catch((err) => {
  console.error("Failed to initialize database on startup:", err)
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
