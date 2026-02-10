# LinguaAccess - Accessible Language Learning Platform

> Revolutionary cloud-based language learning platform engineered for learners with cognitive, linguistic, and sensory disabilities.

## 🎯 Project Overview

LinguaAccess is built from the ground up with neurodiversity at its core. It's designed for learners with:
- **Dyslexia**: Dyslexia-friendly fonts, syllable highlighting, bionic reading
- **ADHD**: Focus mode, chunked content, frequent progress checkpoints
- **Autism Spectrum**: Predictable patterns, explicit structure, sensory controls
- **Auditory Processing Disorder**: Full transcripts, adjustable playback speed

### Tech Stack

**Frontend:**
- React 18.3+ with TypeScript
- Next.js 14+ (App Router)
- Tailwind CSS 3.4+
- shadcn/ui (Radix UI)
- React Query (TanStack Query)
- NextAuth.js for authentication

**Backend:**
- Node.js 20 LTS with TypeScript
- Express.js 4.18+
- PostgreSQL 16 (Prisma ORM)
- MongoDB 7 (Mongoose)
- Redis 7
- Socket.IO for real-time features

**ML/NLP:**
- Python 3.11+ with FastAPI
- Hugging Face Transformers
- spaCy for NLP

**Infrastructure:**
- Docker & Docker Compose
- GitHub Actions (CI/CD)
- Railway/Render (Deployment)
- Sentry (Error tracking)

## 📁 Project Structure

```
linguaaccess/
├── frontend/                  # Next.js + React frontend
│   ├── src/
│   │   ├── app/             # Next.js app directory
│   │   ├── components/      # React components
│   │   ├── lib/             # Utilities, validation, API clients
│   │   ├── types/           # TypeScript types
│   │   └── styles/          # Global styles
│   ├── public/              # Static assets
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   ├── tailwind.config.ts
│   └── postcss.config.js
│
├── backend/                   # Express.js backend
│   ├── src/
│   │   ├── index.ts         # Server entry point
│   │   ├── config/          # Configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Custom middleware
│   │   ├── routes/          # API routes
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Utilities
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.local.example
│
├── ml-service/               # Python ML service
│   ├── app/
│   │   ├── main.py          # FastAPI app
│   │   ├── routes/          # API endpoints
│   │   ├── services/        # ML services
│   │   └── models/          # ML models
│   ├── pyproject.toml
│   └── requirements.txt
│
├── docker-compose.yml       # Local dev environment
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- Python 3.11+
- Docker & Docker Compose
- PostgreSQL 16 (or use Docker)
- Git

### 1. Clone Repository

```bash
git clone <repository-url>
cd linguaaccess
```

### 2. Set Up Databases

Start PostgreSQL, MongoDB, and Redis with Docker:

```bash
docker-compose up -d
```

Check status:
```bash
docker-compose ps
```

### 3. Frontend Setup

```bash
cd frontend
cp .env.local.example .env.local
npm install
```

Update `.env.local` with your configuration:
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
```

### 4. Backend Setup

```bash
cd ../backend
cp .env.local.example .env.local
npm install
```

Update `.env.local`:
```
DATABASE_URL=postgresql://linguauser:linguapass@localhost:5432/linguaaccess
MONGODB_URL=mongodb://mongouser:mongopass@localhost:27017/linguaaccess
REDIS_URL=redis://:redispass@localhost:6379
NEXTAUTH_SECRET=your-secret-key
JWT_SECRET=your-jwt-secret
```

Set up database:
```bash
npx prisma db push
npx prisma generate
```

### 5. ML Service Setup (Optional)

```bash
cd ../ml-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 6. Run Development Servers

**Terminal 1 - Frontend:**
```bash
cd frontend
npm run dev
# http://localhost:3000
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
# http://localhost:3001
```

**Terminal 3 - ML Service (Optional):**
```bash
cd ml-service
source venv/bin/activate
uvicorn app.main:app --reload --port 3003
```

## ♿ Accessibility Features (WCAG AAA)

### Implemented Standards
- ✅ 7:1 contrast ratio for all text
- ✅ Focus indicators (3px outline)
- ✅ Keyboard navigation (100% of features)
- ✅ Screen reader support
- ✅ Respects `prefers-reduced-motion`
- ✅ Dyslexia-friendly fonts (Lexend, OpenDyslexic)
- ✅ Text size customization
- ✅ Line and letter spacing controls
- ✅ Multiple color schemes (light, dark, sepia, high-contrast)
- ✅ Bold bionic reading mode
- ✅ Captions and transcripts

### Using Accessibility Features

In any component:

```typescript
import { useAccessibility } from '@/components/providers/AccessibilityProvider';

export function MyComponent() {
  const { preferences, updatePreference } = useAccessibility();
  
  return (
    <div style={{ fontSize: `${preferences.fontSize}px` }}>
      Content adapts to user preferences
    </div>
  );
}
```

For disability-specific modes:

```typescript
const { enableDyslexiaMode, enableAdhdMode } = useAccessibility();

// Enable dyslexia mode
onClick={() => enableDyslexiaMode()}
```

## 📚 Developer 1 Responsibilities (You)

### Feature Areas:
1. **Learner Authentication & Onboarding** → `src/app/(auth)/*`
2. **Learner Dashboard** → `src/app/(learner)/dashboard`
3. **Lesson Learning Interface** → `src/app/(learner)/lessons`
4. **Pronunciation Practice** → `src/app/(learner)/practice/pronunciation`
5. **Parent Dashboard** → `src/app/(parent)/dashboard`
6. **Accessibility Features** → `src/components/accessibility/*`

### Key Files to Remember:
- Types: `src/types/index.ts`
- Accessibility Context: `src/components/providers/AccessibilityProvider.tsx`
- Auth Configuration: `src/lib/auth.ts`
- Database Schema: `backend/prisma/schema.prisma`
- Global Styles: `src/app/globals.css`

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm test                 # Unit tests
npm run test:e2e       # E2E tests
npm run test:coverage  # Coverage report
```

### Backend Tests
```bash
cd backend
npm test
```

### Accessibility Testing
```bash
npm run test:a11y      # WCAG AAA compliance check
```

## 📦 Building for Production

### Frontend
```bash
cd frontend
npm run build
npm start
```

### Backend
```bash
cd backend
npm run build
npm start
```

## 🔒 Security

- All passwords hashed with bcrypt
- JWT tokens for authentication
- Environment variables for secrets (never commit `.env.local`)
- CORS enabled only for trusted origins
- SQL injection protection via Prisma
- XSS protection via React
- CSRF tokens in forms

## 📖 Documentation

- [Platform Specification](./accessible_language_platform_specification.md)
- [Homeschool Support](./homeschool_support_documentation.md)
- [Task Split & Architecture](./realistic_fullstack_task_split.md)

## 🐛 Debugging

### View Database
```bash
cd backend
npx prisma studio
```

### View Logs
```bash
# Frontend
tail -f frontend/.logs.txt

# Backend
tail -f backend/.logs.txt
```

## 📞 Support

For issues or questions:
1. Check the documentation
2. Review existing issues
3. Create a new issue with detailed context
4. Contact team lead

## 📝 Contributing Guidelines

1. Create feature branch: `git checkout -b feature/your-feature`
2. Implement with tests
3. Ensure accessibility compliance
4. Submit PR with description
5. Pass all checks before merge

## 📄 License

LinguaAccess © 2026. All rights reserved.

---

**Happy coding! Remember: Build for ALL learners.** ♿✨
