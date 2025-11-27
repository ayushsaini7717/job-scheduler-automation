import { neon } from "@neondatabase/serverless"
import { initDatabase } from "@/lib/db"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    try {
      await initDatabase()
    } catch (err) {
      console.log(err);
    }

    const jobs = await sql.query("SELECT * FROM jobs ORDER BY createdAt DESC")
    return Response.json(jobs)
  } catch (error) {
    return Response.json({ error: "Failed to fetch jobs" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    try {
      await initDatabase()
    } catch (err) {
      console.log(err);
    }

    const { taskName, payload, priority } = await request.json()

    if (!taskName || !payload || !priority) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    const id = `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    const result = await sql.query(
      "INSERT INTO jobs (id, taskName, payload, priority, status) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [id, taskName, JSON.stringify(payload), priority, "pending"],
    )

    return Response.json(result[0], { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to create job" }, { status: 500 })
  }
}
