import { initDatabase } from "@/lib/db"

export async function GET() {
  try {
    await initDatabase()
    return Response.json({ message: "Database initialized successfully" })
  } catch (error) {
    return Response.json({ error: "Failed to initialize database" }, { status: 500 })
  }
}

export async function POST() {
  return GET()
}
