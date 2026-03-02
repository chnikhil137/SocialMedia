# CreatorScope

CreatorScope is a full-stack, production-ready SaaS application for Instagram analytics. It provides content creators with deep insights into their audience, growth, consistency, and revenue.

## 🚀 Features

- **Authentication:** Secure JWT session-based auth with bcrypt hashing.
- **Instagram Integration:** Official Instagram Graph API OAuth flow.
- **Automated Sync:** Background cron jobs to automatically fetch daily metrics and store them.
- **Beautiful Dashboard:** Built with Next.js App Router, Tailwind CSS (v4), and Recharts. Dark mode first.
- **Revenue Calculator:** Estimate ad revenue based on CPM logic.
- **Consistency Heatmap:** View your 30-day posting streaks visually.

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS, `clsx`, `tailwind-merge`
- **Database:** PostgreSQL (via Prisma ORM)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Auth & Crypto:** `jsonwebtoken`, `bcrypt`, Node `crypto` for token encryption

## 📦 Setup Instructions

### 1. Prerequisites
- Node.js 18+
- PostgreSQL server (local or hosted like Supabase/Neon)

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file based on `.env.example`:
```env
DATABASE_URL="postgres://user:password@localhost:5432/creatorscope"
JWT_SECRET="your_secure_random_string"
INSTAGRAM_APP_ID="your_instagram_app_id"
INSTAGRAM_APP_SECRET="your_instagram_app_secret"
INSTAGRAM_REDIRECT_URI="http://localhost:3000/api/auth/instagram/callback"
# Vercel Cron Secret (for production)
CRON_SECRET="your_cron_secret"
```

### 4. Database Setup
Push the schema to your database and generate the Prisma Client:
```bash
npx prisma db push
npx prisma generate
```

### 5. Run the Application
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## ☁️ Deployment

This project is optimized for deployment on Vercel.

1. Push your code to GitHub.
2. Import the repository into Vercel.
3. Add all the environment variables from your `.env` file to your Vercel project settings.
4. Add a `vercel.json` file to enable the Cron Job for `/api/cron/sync`:

```json
{
  "crons": [
    {
      "path": "/api/cron/sync",
      "schedule": "0 */12 * * *"
    }
  ]
}
```

5. Deploy!

## 🛡️ Security

- Instagram Access Tokens are encrypted before being saved into the DB.
- User passwords are securely hashed via bcrypt.
- API endpoints are protected using Next.js Middleware.
