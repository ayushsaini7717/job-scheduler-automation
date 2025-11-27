import { neon } from "@neondatabase/serverless";
import { initDatabase } from "@/lib/db";

const sql = neon(process.env.DATABASE_URL!);

async function triggerWebhook(job: any) {
  const webhookUrl = process.env.WEBHOOK_URL || "";
  try {
    const payload = {
      jobId: job.id,
      taskName: job.taskname ?? job.taskName ?? job.task_name,
      priority: job.priority,
      payload: typeof job.payload === "string" ? JSON.parse(job.payload) : job.payload,
      completedAt: new Date().toISOString(),
      status: "completed",
    };

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const text = await res.text();

    try {
      const logId = `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      await sql.query(
        "INSERT INTO webhook_logs (id, jobId, url, payload, statusCode, response) VALUES ($1, $2, $3, $4, $5, $6)",
        [logId, job.id, webhookUrl, JSON.stringify(payload), res.status, text]
      );
    } catch (err) {
      console.log(err);
    }
  } catch (err) {
      console.log(err);
  }
}

export async function POST(request: Request, context: { params: any }) {
  const { params } = context;
  const { id } = await params;

  try {
    try {
      await initDatabase();
    } catch (err) {
      //@ts-ignore
      console.log(err);
    }

    const selectResult = await sql.query("SELECT * FROM jobs WHERE id = $1", [id]);
    //@ts-ignore
    const selectRows = Array.isArray(selectResult) ? selectResult : selectResult.rows ?? selectResult;

    if (!selectRows || selectRows.length === 0) {
      return new Response(JSON.stringify({ error: "Job not found (select)" }), { status: 404 });
    }
    await sql.query("UPDATE jobs SET status = $1, updatedAt = NOW() WHERE id = $2", ["running", id]);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    const updateResult = await sql.query(
      "UPDATE jobs SET status = $1, updatedAt = NOW() WHERE id = $2 RETURNING *",
      ["completed", id]
    );
    //@ts-ignore
    const rows = Array.isArray(updateResult) ? updateResult : updateResult.rows ?? updateResult;

    if (!rows || rows.length === 0) {
      return new Response(JSON.stringify({ error: "Job not found (update)" }), { status: 404 });
    }

    const job = rows[0];
    await triggerWebhook(job);

    return new Response(JSON.stringify(job), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to run job" }), { status: 500 });
  }
}
