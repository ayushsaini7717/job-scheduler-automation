# Job Scheduler & Automation System

A full-stack job scheduling and automation platform built with Next.js, Express, and MySQL. Create, run, and track background tasks with real-time status updates and webhook integration.

## Features

- **Create Jobs** - Schedule tasks with JSON payload support
- **Run Jobs** - Trigger jobs with 3-second simulation processing
- **Track Status** - Real-time job status (pending - running - completed)
- **Filter & Search** - Filter by status and priority
- **Webhook Integration** - Automatic webhook triggers on job completion
- **Job Details** - View detailed job information and payload
- **Beautiful Dashboard** - Modern UI with Tailwind CSS and shadcn/ui
- **Production Ready** - Environment variables, error handling, logging

## Architecture

\`\`\`
Frontend (Next.js + React)
    ↓
API Routes (Node.js/Next.js)
    ↓
Database (MySQL + Prisma ORM)
    ↓
Webhook Trigger (External Service)
\`\`\`

### Database Schema

**Jobs Table**
- `id` (String) - Primary key
- `taskName` (String) - Name of the task
- `payload` (JSON) - Task payload/configuration
- `priority` (String) - Low, Medium, High
- `status` (String) - pending, running, completed
- `createdAt` (DateTime) - Created timestamp
- `updatedAt` (DateTime) - Updated timestamp

**WebhookLog Table**
- `id` (String) - Primary key
- `jobId` (String) - Foreign key to Job
- `url` (String) - Webhook URL
- `payload` (JSON) - Sent payload
- `statusCode` (Int) - Response status
- `response` (String) - Response body
- `createdAt` (DateTime) - Log timestamp

## Setup Instructions

### Prerequisites
- Node.js 18+
- MySQL 8.0+
- npm or yarn

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Database Setup

Create a MySQL database:
\`\`\`sql
CREATE DATABASE job_scheduler;
\`\`\`

Update `.env.local` with your database URL:
\`\`\`env
DATABASE_URL="mysql://username:password@localhost:3306/job_scheduler"
\`\`\`

Run Prisma migrations:
\`\`\`bash
npm run prisma:push
\`\`\`

### 3. Webhook Setup

Get your unique webhook URL from [webhook.site](https://webhook.site):
1. Go to https://webhook.site
2. Copy your unique URL
3. Add to `.env.local`:
\`\`\`env
WEBHOOK_URL="https://webhook.site/your-unique-id"
\`\`\`

### 4. Start Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit http://localhost:3000

## API Documentation

### Create Job
**POST** `/api/jobs`
\`\`\`json
{
  "taskName": "Send Email",
  "payload": {"email": "user@example.com", "subject": "Hello"},
  "priority": "High"
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": "clj4...",
  "taskName": "Send Email",
  "payload": {"email": "user@example.com", "subject": "Hello"},
  "priority": "High",
  "status": "pending",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
\`\`\`

### List Jobs
**GET** `/api/jobs`

Returns array of all jobs sorted by creation date (newest first).

### Get Job Details
**GET** `/api/jobs/:id`

Returns specific job with full details.

### Run Job
**POST** `/api/run-job/:id`

Triggers job execution:
1. Sets status to "running"
2. Simulates 3 seconds of processing
3. Sets status to "completed"
4. Triggers webhook POST to configured URL

## Webhook Integration

When a job completes, a POST request is sent to your webhook URL:

\`\`\`json
{
  "jobId": "clj4...",
  "taskName": "Send Email",
  "priority": "High",
  "payload": {"email": "user@example.com"},
  "completedAt": "2024-01-15T10:30:03Z",
  "status": "completed"
}
\`\`\`

**Webhook logs** are stored in the `WebhookLog` table for auditing.

## UI Components

- **Dashboard** - Main job management view
- **Create Job Form** - Sticky form for job creation with JSON validation
- **Jobs Table** - Filterable job listing with actions
- **Job Detail Modal** - View full job details and payload
- **Status Badges** - Color-coded status and priority indicators
- **Stats Cards** - Quick overview of job statistics

## Environment Variables

Required:
\`\`\`env
DATABASE_URL=mysql://user:password@host:3306/db
WEBHOOK_URL=https://webhook.site/your-id
\`\`\`

Optional:
\`\`\`env
NEXT_PUBLIC_API_URL=http://localhost:3000
\`\`\`

## Tech Stack

**Frontend**
- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui components
- Radix UI

**Backend**
- Next.js API Routes
- Prisma ORM

**Database**
- MySQL 8.0+

**Deployment**
- Vercel (recommended for frontend)
- Any Node.js host (backend/database)

##  Deployment

### Frontend to Vercel
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

### Database Migration on Production
\`\`\`bash
npm run prisma:push
\`\`\`

## Error Handling

- **Database errors** - Logged to console with descriptive messages
- **Webhook failures** - Logged with status code and response
- **Job execution errors** - Caught and returned with 500 status
- **Invalid JSON** - Validation in frontend, error feedback

## Logging

All logs are console-logged:
- Job creation/updates
- Webhook requests/responses
- Database errors
- Status transitions

Access webhook logs via Prisma Studio:
\`\`\`bash
npm run prisma:studio
\`\`\`

## AI Usage Disclosure

**Tools Used:** AI tools such as ChatGPT and Copilot were used 
**Model:** GPT 5.1 
**What AI helped with:**
- Helping make parts of the UI more responsive
- Providing small improvements to UI layout and styling
- Assisting in fixing bugs and errors during development
- Error handling

## Future Enhancements

- [ ] Job scheduling with cron expressions
- [ ] Authentication and authorization
- [ ] Job retry logic with exponential backoff
- [ ] Job history and analytics
- [ ] Multiple webhook targets
- [ ] Job templates
- [ ] Real-time updates with WebSockets
- [ ] Docker containerization


## Support

For issues or questions, refer to:
- Next.js: https://nextjs.org/docs
- Prisma: https://www.prisma.io/docs
- Tailwind: https://tailwindcss.com/docs

---
