import { neon } from "@neondatabase/serverless"
import { initDatabase } from "@/lib/db"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    try {
      await initDatabase()
    } catch (err) {
      console.log(err);
    }

    const jobs = await sql.query("SELECT * FROM jobs WHERE id = $1", [params.id])

    if (jobs.length === 0) {
      return Response.json({ error: "Job not found" }, { status: 404 })
    }

    return Response.json(jobs[0])
  } catch (error) {
    return Response.json({ error: "Failed to fetch job" }, { status: 500 })
  }
}
