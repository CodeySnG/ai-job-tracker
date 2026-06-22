# AI Job Application Tracker 🚀

A modern, AI-powered job application tracking platform built with Next.js 14, React, and TypeScript.

## ✨ Features

- **AI-Powered Match Scoring** - Automatically analyzes job descriptions against your resume using OpenAI to generate match scores (0-100%)
- **Smart Insights** - Get tailored AI analysis notes for each application
- **Beautiful UI** - Clean, responsive design with Tailwind CSS and Lucide icons
- **Database Integration** - PostgreSQL/MySQL/SQLite support via Prisma ORM
- **Real-time Updates** - Next.js revalidation for instant data refreshes
- **Schema Validation** - Zod-based form validation for robust input handling

## 🛠️ Tech Stack

| Technology | Version |
|------------|---------|
| Next.js | 14.2.15+ |
| React | 18.x |
| TypeScript | 5.x |
| Prisma ORM | 5.14.0+ |
| OpenAI SDK | 4.47.1+ |
| Tailwind CSS | 3.4.1+ |
| Zod | 3.23.8+ |

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd job-tracker

# Install dependencies
npm install

# Set up environment variables (see .env.example)
cp .env.example .env
nano .env  # Edit with your API keys and database URL
```

## 🚀 Development

```bash
# Start development server
npm run dev

# Build for production
npm run build && npm start

# Run linter
npm run lint
```

## 🗄️ Database Setup

1. Create a Prisma schema in `prisma/schema.prisma`:
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  url      = env("DATABASE_URL")
}

model JobApplication {
  id          String   @id @default(cuid())
  companyName String
  jobTitle    String
  jobUrl      String?
  matchScore  Int?     // 0-100 AI match percentage
  aiNotes     String?
  createdAt   DateTime @default(now())
}
```

2. Run migrations:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

## 📊 Data Model

| Field | Type | Description |
|-------|------|-------------|
| `id` | String (cuid) | Unique identifier |
| `companyName` | String | Company name |
| `jobTitle` | String | Position title |
| `jobUrl` | String? | Job posting URL |
| `matchScore` | Int? | AI-generated match percentage (0-100) |
| `aiNotes` | String? | AI analysis notes |
| `createdAt` | DateTime | Timestamp of creation |

## 🎨 Color Scheme

The app uses a modern color palette:
- **Primary**: Indigo/Blue tones
- **Background**: Slate gradients
- **Success**: Green for high match scores (80%+)
- **Warning**: Yellow for medium matches (60-79%)
- **Error**: Red for low matches (<60%)

## 🔧 Configuration

### Environment Variables

```env
DATABASE_URL="postgresql://user:password@localhost:5432/jobtracker"
OPENAI_API_KEY="your-api-key-here"
NEXT_PUBLIC_APP_NAME="AI Job Application Tracker"
```

## 📝 License

MIT - Feel free to use this project for personal or commercial purposes.

---

Built with ❤️ using Next.js, Tailwind CSS, and OpenAI API
