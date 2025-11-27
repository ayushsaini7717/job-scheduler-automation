# Setup & Installation Guide

## Prerequisites

- Node.js 18+ and npm
- Git
- A Neon account (free tier at https://neon.tech)
- A webhook.site account (free at https://webhook.site)

## Step 1: Create Neon Database

1. Sign up at https://console.neon.tech
2. Create a new project
3. Copy the connection string from the dashboard
4. It will look like: `postgresql://user:password@host/database`

## Step 2: Get Webhook URL

1. Visit https://webhook.site
2. Copy your unique webhook ID (shown in the URL)
3. Create your webhook URL: `https://webhook.site/{unique-id}`

## Step 3: Clone & Setup Project

\`\`\`bash
# Clone repository
git clone <url>
cd job-scheduler-automation

# Install dependencies
npm install
\`\`\`

## Step 4: Configure Environment Variables

Create `.env.local` in the project root:

\`\`\`env
DATABASE_URL="postgresql://user:password@host/database"
WEBHOOK_URL="https://webhook.site/your-unique-id"
NEXT_PUBLIC_API_URL="http://localhost:3000"
\`\`\`

Replace with your actual values from Steps 1 and 2.

## Step 5: Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit http://localhost:3000

The database tables will be created automatically on first run.

## Step 6: Test the Application

1. **Create a Job:**
   - Enter Task Name: "Send Welcome Email"
   - Priority: "High"
   - Payload:
     \`\`\`json
     {
       "email": "user@example.com",
       "subject": "Welcome!",
       "body": "Welcome to Job Scheduler"
     }
     \`\`\`
   - Click "Create Job"

2. **Run the Job:**
   - Click the "Run" button next to your job
   - Status will change: pending → running → completed
   - Check webhook.site for the webhook call

3. **View Details:**
   - Click "Details" to see full job information
   - Check status changes in real-time (updates every 2 seconds)

## Troubleshooting Setup

### Database Connection Error
\`\`\`
Error: connect ENOTFOUND
\`\`\`
- Double-check DATABASE_URL format
- Ensure Neon database is active
- Try connection from Neon dashboard

### "Failed to create job"
- Check that tables were created (should happen automatically)
- Verify DATABASE_URL is set correctly
- Check browser console for full error

### Webhook not triggering
- Verify WEBHOOK_URL is correct and public
- Check webhook.site dashboard for incoming requests
- Look at server logs for fetch errors

## Production Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md)

