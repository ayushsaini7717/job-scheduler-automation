import { neon } from "@neondatabase/serverless"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set")
}

export const sql = neon(process.env.DATABASE_URL)

export async function initDatabase() {
  try {
    await sql.query(`
      CREATE TABLE IF NOT EXISTS jobs (
        id VARCHAR(36) PRIMARY KEY,
        taskName VARCHAR(255) NOT NULL,
        payload JSONB NOT NULL,
        priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
        status VARCHAR(20) NOT NULL DEFAULT 'pending',
        createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `)

    await sql.query(`
      CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status)
    `)

    await sql.query(`
      CREATE INDEX IF NOT EXISTS idx_jobs_priority ON jobs(priority)
    `)

    await sql.query(`
      CREATE INDEX IF NOT EXISTS idx_jobs_createdAt ON jobs(createdAt)
    `)

    await sql.query(`
      CREATE TABLE IF NOT EXISTS webhook_logs (
        id VARCHAR(36) PRIMARY KEY,
        jobId VARCHAR(36) NOT NULL,
        url VARCHAR(512) NOT NULL,
        payload JSONB NOT NULL,
        statusCode INT NOT NULL,
        response TEXT,
        createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (jobId) REFERENCES jobs(id) ON DELETE CASCADE
      )
    `)

    await sql.query(`
      CREATE INDEX IF NOT EXISTS idx_webhook_logs_jobId ON webhook_logs(jobId)
    `)

    await sql.query(`
      CREATE INDEX IF NOT EXISTS idx_webhook_logs_createdAt ON webhook_logs(createdAt)
    `)

  } catch (error) {
    console.log(error);
    throw error
  }
}
