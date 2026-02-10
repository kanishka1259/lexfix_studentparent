# LinguaAccess Project Structure - Complete File Tree

```
linguaaccess/                          # Root project directory
│
├── 📄 README.md                        # Main project documentation
├── 📄 IMPLEMENTATION_GUIDE.md          # Step-by-step implementation for you (READ THIS!)
├── 📄 ARCHITECTURE.md                  # System architecture & diagrams
├── 📄 QUICK_START.md                   # Quick reference & checklist (START HERE!)
├── 📄 docker-compose.yml               # Local database setup
├── 📄 .gitignore                       # Git ignore rules
│
│
├── 📁 frontend/                        # React + Next.js Frontend
│   │
│   ├── 📄 package.json                 # npm dependencies
│   ├── 📄 tsconfig.json                # TypeScript configuration
│   ├── 📄 next.config.js               # Next.js configuration
│   ├── 📄 tailwind.config.ts           # Tailwind CSS config (WCAG AAA)
│   ├── 📄 postcss.config.js            # PostCSS configuration
│   ├── 📄 .env.local                   # Environment variables (dev)
│   ├── 📄 .env.local.example           # Environment variables template
│   │
│   ├── 📁 src/
│   │   │
│   │   ├── 📁 app/                     # Next.js App Router
│   │   │   │
│   │   │   ├── 📄 layout.tsx           # ✅ Root layout with AccessibilityProvider
│   │   │   ├── 📄 globals.css          # ✅ Global WCAG AAA styles
│   │   │   │
│   │   │   ├── 📁 (auth)/              # Auth pages (public routes)
│   │   │   │   ├── signup/page.tsx     # (TODO) Sign-up page
│   │   │   │   ├── login/page.tsx      # (TODO) Login page
│   │   │   │   ├── verify-email/page.tsx # (TODO) Email verification
│   │   │   │   └── reset-password/page.tsx # (TODO) Password reset
│   │   │   │
│   │   │   ├── 📁 onboarding/          # Onboarding wizard
│   │   │   │   └── page.tsx            # (TODO) Multi-step form
│   │   │   │
│   │   │   ├── 📁 (learner)/           # Learner pages (protected)
│   │   │   │   ├── dashboard/
│   │   │   │   │   └── page.tsx        # (TODO) Learner dashboard
│   │   │   │   ├── lessons/
│   │   │   │   │   └── [id]/page.tsx   # (TODO) Lesson player
│   │   │   │   ├── practice/
│   │   │   │   │   └── pronunciation/
│   │   │   │   │       └── page.tsx    # (TODO) Speech practice
│   │   │   │   └── portfolio/
│   │   │   │       └── page.tsx        # (TODO) Portfolio view
│   │   │   │
│   │   │   └── 📁 (parent)/            # Parent pages (protected)
│   │   │       ├── dashboard/
│   │   │       │   └── page.tsx        # (TODO) Parent dashboard
│   │   │       ├── children/
│   │   │       │   └── [id]/progress/
│   │   │       │       └── page.tsx    # (TODO) Child progress
│   │   │       └── messages/
│   │   │           └── page.tsx        # (TODO) Messages
│   │   │
│   │   ├── 📁 components/              # React components
│   │   │   │
│   │   │   ├── 📁 providers/           # Context providers
│   │   │   │   └── AccessibilityProvider.tsx  # ✅ CORE COMPONENT - Manages all a11y
│   │   │   │
│   │   │   ├── 📁 auth/                # (TODO) Auth components
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── SignUpForm.tsx
│   │   │   │   └── FormField.tsx
│   │   │   │
│   │   │   ├── 📁 learner/             # (TODO) Learner components
│   │   │   │   ├── LessonCard.tsx
│   │   │   │   ├── ProgressIndicator.tsx
│   │   │   │   └── AchievementBadge.tsx
│   │   │   │
│   │   │   ├── 📁 parent/              # (TODO) Parent components
│   │   │   │   ├── ChildProgressCard.tsx
│   │   │   │   └── ActivityChart.tsx
│   │   │   │
│   │   │   ├── 📁 accessibility/       # (TODO) Accessibility controls
│   │   │   │   ├── AccessibilityToolbar.tsx
│   │   │   │   ├── FontSelector.tsx
│   │   │   │   ├── ColorSchemeToggle.tsx
│   │   │   │   └── DisabilityModeButtons.tsx
│   │   │   │
│   │   │   └── 📁 ui/                  # shadcn/ui components
│   │   │       ├── button.tsx
│   │   │       ├── input.tsx
│   │   │       ├── card.tsx
│   │   │       └── ... (copy from shadcn/ui as needed)
│   │   │
│   │   ├── 📁 lib/                     # Utilities & helpers
│   │   │   │
│   │   │   ├── 📄 auth.ts              # ✅ NextAuth configuration
│   │   │   ├── 📄 db.ts                # ✅ Prisma client
│   │   │   │
│   │   │   ├── 📁 validations/
│   │   │   │   └── auth.ts             # ✅ Zod validation schemas
│   │   │   │
│   │   │   ├── 📁 api/                 # (TODO) API client functions
│   │   │   │   ├── learner.ts
│   │   │   │   ├── parent.ts
│   │   │   │   └── auth.ts
│   │   │   │
│   │   │   ├── 📁 hooks/               # (TODO) Custom React hooks
│   │   │   │   ├── useAuth.ts
│   │   │   │   └── useLearnerData.ts
│   │   │   │
│   │   │   └── 📁 utils/               # Utility functions
│   │   │       ├── formatters.ts
│   │   │       └── helpers.ts
│   │   │
│   │   └── 📁 types/                   # TypeScript types
│   │       └── index.ts                # ✅ All type definitions
│   │
│   └── 📁 public/                      # Static files
│       ├── favicon.ico
│       ├── logo.svg
│       └── ...
│
│
├── 📁 backend/                         # Express.js Backend
│   │
│   ├── 📄 package.json                 # npm dependencies
│   ├── 📄 tsconfig.json                # TypeScript configuration
│   ├── 📄 .env.local                   # Environment variables (dev)
│   ├── 📄 .env.local.example           # Environment variables template
│   │
│   ├── 📁 src/
│   │   │
│   │   ├── 📄 index.ts                 # ✅ Server entry point (Express app)
│   │   ├── 📄 db.ts                    # ✅ Prisma client connection
│   │   │
│   │   ├── 📁 routes/                  # (TODO) API route handlers
│   │   │   ├── auth.ts                 # POST /api/auth/*
│   │   │   ├── learner.ts              # GET/POST /api/learner/*
│   │   │   ├── parent.ts               # GET/POST /api/parent/*
│   │   │   └── messages.ts             # GET/POST /api/messages/*
│   │   │
│   │   ├── 📁 controllers/             # (TODO) Business logic
│   │   │   ├── authController.ts
│   │   │   ├── learnerController.ts
│   │   │   ├── parentController.ts
│   │   │   └── messageController.ts
│   │   │
│   │   ├── 📁 services/                # (TODO) Helper services
│   │   │   ├── authService.ts          # Bcrypt, JWT
│   │   │   ├── emailService.ts         # SendGrid
│   │   │   ├── learnerService.ts       # Business logic
│   │   │   └── fileService.ts          # S3 uploads
│   │   │
│   │   ├── 📁 middleware/              # (TODO) Express middleware
│   │   │   ├── authMiddleware.ts       # JWT verification
│   │   │   ├── errorHandler.ts         # Error handling
│   │   │   └── validation.ts           # Zod validation
│   │   │
│   │   ├── 📁 config/
│   │   │   └── database.ts             # Database config
│   │   │
│   │   └── 📁 types/
│   │       └── index.ts                # TypeScript types
│   │
│   ├── 📁 prisma/
│   │   ├── 📄 schema.prisma            # ✅ Complete database schema
│   │   └── 📁 migrations/              # Database migrations (auto-generated)
│   │
│   └── 📁 dist/                        # Compiled JavaScript (generated on build)
│
│
├── 📁 ml-service/                      # Python ML/NLP Service
│   │
│   ├── 📄 pyproject.toml               # Poetry dependencies
│   ├── 📄 requirements.txt              # pip dependencies
│   ├── 📄 .env.local                   # Environment variables
│   │
│   ├── 📁 app/
│   │   │
│   │   ├── 📄 main.py                  # FastAPI app entry point
│   │   │
│   │   ├── 📁 routes/                  # (TODO) API endpoints
│   │   │   ├── pronunciation.py
│   │   │   ├── text_analysis.py
│   │   │   └── recommendations.py
│   │   │
│   │   ├── 📁 services/                # (TODO) ML services
│   │   │   ├── speech_recognition.py
│   │   │   ├── text_processing.py
│   │   │   └── recommendation_engine.py
│   │   │
│   │   └── 📁 models/                  # ML models
│   │       ├── pronunciation_model.py
│   │       └── semantic_model.py
│   │
│   └── 📁 venv/                        # Virtual environment (don't commit)
│
│
└── 📁 docs/                            # Additional documentation (optional)
    ├── API.md                          # API documentation
    ├── ACCESSIBILITY.md                # Detailed a11y standards
    └── CONTRIBUTING.md                 # Contribution guidelines

```

---

## Directory Summary

### 📂 Key Directories for You (Developer 1)

#### Frontend:
```
frontend/src/
├── app/                          Make pages here
│   ├── (auth)/                   ← Auth pages
│   ├── (learner)/                ← Learner pages
│   ├── (parent)/                 ← Parent pages
│   ├── layout.tsx                ✅ Already done
│   └── globals.css               ✅ Already done
│
├── components/
│   ├── providers/                ← AccessibilityProvider ✅ Already done
│   ├── auth/                     ← Create auth components
│   ├── learner/                  ← Create learner components
│   ├── parent/                   ← Create parent components
│   └── accessibility/            ← Create accessibility toolbar
│
├── lib/
│   ├── auth.ts                   ✅ Already configured
│   ├── db.ts                     ✅ Already done
│   ├── validations/auth.ts       ✅ Already done
│   └── api/                      ← Create API client functions
│
└── types/index.ts                ✅ All types defined
```

#### Backend:
```
backend/src/
├── index.ts                      ✅ Server ready
├── db.ts                         ✅ DB connection ready
│
├── routes/                       ← Create routes here
├── controllers/                  ← Create controllers here
├── services/                     ← Create services here
├── middleware/                   ← Create middleware here
│
└── types/                        ← Add types as needed
```

---

## File Naming Conventions

### Frontend Components
- **Pages**: `page.tsx` (Next.js convention)
- **Components**: `ComponentName.tsx` (PascalCase)
- **Hooks**: `useHookName.ts` (camelCase with 'use' prefix)
- **Utils**: `utilName.ts` (camelCase)
- **Styles**: Global only (no CSS files per component)

### Backend Files
- **Routes**: `routeName.ts` (camelCase)
- **Controllers**: `resourceController.ts` (camelCase)
- **Services**: `resourceService.ts` (camelCase)
- **Middleware**: `middlewareName.ts` (camelCase)
- **Models**: Defined in Prisma schema (not separate files)

### Database
- **Models**: PascalCase (User, LearnerProfile, etc.)
- **Fields**: camelCase (firstName, emailVerified, etc.)
- **Enums**: PascalCase (UserRole, ProgressStatus, etc.)

---

## What's Ready vs What You Need to Build

### ✅ READY (Don't modify)
- `frontend/.` (all config files)
- `frontend/src/app/layout.tsx`
- `frontend/src/app/globals.css`
- `frontend/src/components/providers/AccessibilityProvider.tsx`
- `frontend/src/lib/auth.ts`
- `frontend/src/lib/db.ts`
- `frontend/src/lib/validations/auth.ts`
- `frontend/src/types/index.ts`
- `backend/src/index.ts`
- `backend/src/db.ts`
- `backend/prisma/schema.prisma`
- All config files

### 🔧 TODO (You'll create these)
- `frontend/src/app/(auth)/*/page.tsx` (signup, login, verify, reset)
- `frontend/src/app/onboarding/page.tsx`
- `frontend/src/app/(learner)/*/page.tsx` (dashboard, lessons, practice)
- `frontend/src/app/(parent)/*/page.tsx` (dashboard, monitoring)
- `frontend/src/components/auth/*` (form components)
- `frontend/src/components/learner/*` (dashboard, lesson components)
- `frontend/src/components/parent/*` (monitoring components)
- `frontend/src/components/accessibility/*` (toolbar, preferences)
- `frontend/src/lib/api/*` (API client functions)
- `backend/src/routes/*` (API endpoints)
- `backend/src/controllers/*` (business logic)
- `backend/src/services/*` (helpers)
- `backend/src/middleware/*` (auth, validation, etc.)

---

## Size Estimate

```
Total Files: ~50+ to create
├── Frontend pages: 12+
├── Frontend components: 20+
├── Frontend utilities: 5+
├── Backend routes: 5+
├── Backend controllers: 5+
├── Backend services: 5+
└── Backend middleware: 3+

Total Lines of Code to Write: ~5,000-7,000
(Foundation already written: ~3,000)
```

---

## You Got This! 🚀

The structure is clear, the types are defined, the accessibility is built in. Now it's just about building the features one by one following the implementation guide.

Start with authentication (Week 1), then move through the other features systematically. Each feature builds on the previous one.

**Happy coding!** ✨
