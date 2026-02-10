# LinguaAccess Implementation Guide - Step by Step

> **Developer 1 Focus**: Learner & Parent Experience (Frontend + Backend APIs)

## ✅ COMPLETED STEPS (What We've Done)

### Step 1: Project Structure ✓
- Created separate folders for `frontend/`, `backend/`, and `ml-service/`
- Each has its own package.json, configuration, and source directory

```
linguaaccess/
├── frontend/        (React + Next.js + TypeScript)
├── backend/         (Express.js + TypeScript)  
├── ml-service/      (Python + FastAPI)
└── docker-compose.yml (Local database setup)
```

### Step 2: Frontend Setup ✓

#### 2.1 Dependencies
- **Framework**: Next.js 14+ with React 18.3+
- **Styling**: Tailwind CSS + shadcn/ui components
- **State**: React Query + Zustand + Context API
- **Auth**: NextAuth.js
- **Validation**: Zod (shared with backend)
- **Testing**: Vitest, React Testing Library, Playwright

#### 2.2 TypeScript Configuration
- Strict mode enabled
- Path aliases configured (`@/components`, `@/lib`, etc.)
- Full type safety across the app

#### 2.3 Tailwind CSS with Accessibility
- WCAG AAA compliant color palette (7:1 contrast)
- Dyslexia-friendly fonts (Lexend, OpenDyslexic)
- Semantic colors (success, error, warning, info)
- Custom utilities for accessibility
- High contrast and dark mode support

#### 2.4 Global CSS for WCAG AAA
Created **global accessibility stylesheet** with:
- ✅ 3px focus outlines (visible on all interactive elements)
- ✅ Dyslexia support (font options, spacing, bionic reading)
- ✅ ADHD support (focus mode, reduced clutter)
- ✅ Reduced motion respect
- ✅ 44x44px minimum touch targets
- ✅ High contrast mode support
- ✅ Screen reader optimizations

### Step 3: Accessibility Infrastructure ✓

#### 3.1 AccessibilityProvider Component
Centralized context provider that manages:
- **Font families**: system, Lexend, OpenDyslexic
- **Typography**: size (8-48px), line spacing, letter spacing
- **Color schemes**: light, dark, sepia, high-contrast
- **Disability modes**: Dyslexia, ADHD, Autism, Auditory Processing
- **Special features**: Focus mode, bionic reading, reduced motion
- **Speech**: Enable/disable, language, subtitles

#### 3.2 Accessibility Hook
```typescript
const { preferences, updatePreference, enableDyslexiaMode } = useAccessibility();
```

### Step 4: Database Schema (Prisma) ✓

Comprehensive PostgreSQL schema includes:
- **Users**: Authentication, roles (Learner, Parent, Educator)
- **LearnerProfile**: Disability info, preferences, progress
- **ParentProfile**: Child management, monitoring
- **Lessons**: Content, multi-modal delivery
- **Assessment**: Quizzes, grading
- **Progress**: Tracking competency mastery
- **Portfolio**: Student work samples and evidence
- **Messages**: Educator ↔ Parent communication

### Step 5: Authentication Setup ✓

#### 5.1 NextAuth Configuration
- Email/password authentication
- JWT-based sessions
- Role-based access (Learner, Parent, Educator, Admin)
- Secure password hashing (bcrypt)
- Last login tracking

#### 5.2 Zod Validation Schemas
- Login validation
- Sign-up validation (with password strength)
- Email verification
- Password reset

### Step 6: Docker Compose for Local Dev ✓
Automated setup for:
- PostgreSQL 16
- MongoDB 7
- Redis 7

Run once: `docker-compose up -d` and all databases ready!

### Step 7: Project Documentation ✓
- Comprehensive README
- Configuration examples
- Getting started guide
- Developer responsibilities

---

## 🎯 NEXT STEPS (What You'll Build)

### Phase 1: Authentication (Weeks 1-2)

#### Task 1.1: Sign-Up Page
**File**: `frontend/src/app/(auth)/signup/page.tsx`

What to build:
- Form with email, password, first name, last name
- Real-time validation using Zod
- Password strength indicator
- Terms & Privacy agreement checkboxes
- Accessible form design (labels, error hints, focus indicators)
- API call to `POST /api/auth/signup`
- Email verification flow

**Accessibility**:
- Each form field must have clear labels
- Error messages must have role="alert"
- Focus must be on first error field
- Color-blind friendly validation indicators
- Works with screen readers

#### Task 1.2: Login Page
**File**: `frontend/src/app/(auth)/login/page.tsx`

What to build:
- Email and password form
- "Remember me" checkbox
- "Forgot password" link
- Error handling with clear messages
- Redirect to onboarding after login
- Web accessibility audit pass

#### Task 1.3: Email Verification
**File**: `frontend/src/app/(auth)/verify-email/page.tsx`

What to build:
- 6-digit code input
- Resend code button
- Clear instructions
- Timeout handling

#### Task 1.4: Backend Auth Endpoints
**File**: `backend/src/routes/auth.ts`

Endpoints to create:
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Authenticate user
- `POST /api/auth/verify-email` - Verify email
- `POST /api/auth/request-password-reset` - Reset password
- `POST /api/auth/reset-password` - Complete password reset

**Database Operations**:
- Hash password with bcrypt
- Create User record in PostgreSQL
- Send verification email via SendGrid
- Store reset tokens securely

---

### Phase 2: Onboarding (Weeks 3-4)

**File**: `frontend/src/app/onboarding/page.tsx`

Multi-step wizard (accessible step indicator):

#### Step 1: Role Selection
- Are you a learner or parent?
- Clear descriptions and icons

#### Step 2: Learner Profile (if learner)
- Date of birth
- Grade level
- School name
- Native language
- Desired learning languages

#### Step 3: Disability Information
- What types of disabilities? (optional)
- Checkboxes for: Dyslexia, ADHD, Autism, APD
- IEP goals (textarea)

#### Step 4: Accessibility Preferences
- Font selection with live preview
- Text size slider
- Line spacing adjuster
- Color scheme selection
- Captions preference
- Speech recognition preference

#### Step 5: Confirmation
- Summary of preferences
- Option to adjust
- Complete onboarding

**Accessibility**:
- Progress indicator (step 2 of 5)
- Previous/Next buttons
- Live preview of accessibility changes
- All preferences saved to database

---

### Phase 3: Learner Dashboard (Weeks 5-6)

**File**: `frontend/src/app/(learner)/dashboard/page.tsx`

Show:
- Welcome message personalized with learner name
- Streak counter (days of practice)
- Recent lessons status
- Achievements/badges earned
- Recommended next lesson
- Progress toward current learning goal

**Accessibility**:
- Landmarks: `<main>`, `<aside>`
- Proper heading structure
- Focus management when page loads
- Keyboard navigation between sections

---

### Phase 4: Accessibility Features (Weeks 7-8)

Build dedicated accessibility toolbar accessible from every page:

**File**: `frontend/src/components/accessibility/AccessibilityToolbar.tsx`

Features:
- Font family selector
- Text size adjuster (8-48px)
- Color scheme switcher
- Reset to defaults
- "Help" button with tutorials
- Accessibility statement link

All changes must apply instantly across the app.

---

### Phase 5: Lesson Interface (Weeks 9-10)

**File**: `frontend/src/app/(learner)/lessons/[lessonId]/page.tsx`

Build:
- Multi-modal content display (text + audio + visuals synchronized)
- Transcripts available
- Captions/subtitles
- Playback speed control (0.5x - 2x)
- Pause/Resume
- Progress marker
- Next lesson button

**Accessibility**:
- Keyboard shortcuts (Space to play, arrows to navigate)
- Screen reader support for timeline
- Captions for all audio
- Color-blind friendly visuals

---

### Phase 6: Parent Dashboard (Weeks 11-12)

**File**: `frontend/src/app/(parent)/dashboard/page.tsx`

Show:
- All children in family account
- Each child's progress summary
- Weekly activity report
- Strengths/challenges highlights
- Recommended home activities
- Message center for educator communication
- PDF report export

**Accessibility**:
- Accessible charts/graphs (data tables as fallback)
- Clickable cards for each child
- Focus management

---

## 📚 HOW TO IMPLEMENT EACH FEATURE

### Generic Pattern for All Pages:

```typescript
// frontend/src/app/[section]/[feature]/page.tsx

'use client';

import { useAccessibility } from '@/components/providers/AccessibilityProvider';
import { useState, useEffect } from 'react';

export default function FeaturePage() {
  const { preferences } = useAccessibility();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch data from API
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await fetch('/api/endpoint');
      const data = await response.json();
      // Update state
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div style={{ fontSize: `${preferences.fontSize}px` }}>
      <h1>Feature Title</h1>
      {/* Content */}
    </div>
  );
}
```

---

## 🔌 API ENDPOINTS YOU'LL NEED

### Auth Endpoints
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/verify-email`
- `POST /api/auth/request-password-reset`
- `POST /api/auth/reset-password`

### Learner Endpoints
- `GET /api/learner/profile` - Get learner profile
- `PUT /api/learner/profile` - Update learner profile
- `GET /api/learner/accessibility` - Get accessibility preferences
- `PUT /api/learner/accessibility` - Update accessibility preferences
- `GET /api/learner/dashboard` - Get dashboard data
- `GET /api/learner/lessons` - List lessons
- `GET /api/lessons/:id` - Get lesson content
- `POST /api/lessons/:id/complete` - Mark lesson as complete
- `GET /api/learner/progress` - Get progress data

### Parent Endpoints
- `GET /api/parent/dashboard` - Get parent dashboard
- `GET /api/parent/children` - List child profiles
- `GET /api/parent/children/:id/progress` - Child progress
- `POST /api/messages` - Send message
- `GET /api/messages` - Get conversation threads

---

## 🎓 KEY LEARNING POINTS

### 1. WCAG AAA Compliance
Every component must have:
- ✅ Focus indicator (always visible)
- ✅ Keyboard navigation (no mouse-only interfaces)
- ✅ Screen reader text (use `sr-only` class)
- ✅ Color contrast 7:1
- ✅ Touch targets 44x44px minimum

### 2. Accessibility Context Usage
```typescript
// Any component can access user preferences
const { preferences, updatePreference } = useAccessibility();

// All visual styling should respect preferences
style={{ fontSize: `${preferences.fontSize}px` }}
```

### 3. API Fetching Pattern
```typescript
// Use fetch with error handling
const response = await fetch('/api/endpoint', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

if (!response.ok) {
  // Handle error with user-friendly message
  const error = await response.json();
  throw new Error(error.message);
}
```

### 4. Form Validation
```typescript
// Use Zod schemas for validation
import { loginSchema } from '@/lib/validations/auth';

const result = loginSchema.safeParse(formData);
if (!result.success) {
  // Display field-level errors
  result.error.flatten().fieldErrors
}
```

---

## 💪 You're Ready!

The foundation is in place. Follow the implementation guide above, and you'll build an accessibility-first language platform!

**Key resources**:
- [Prisma Schema](../backend/prisma/schema.prisma) - Database structure
- [Global Styles](../frontend/src/app/globals.css) - WCAG AAA styles
- [Accessibility Provider](../frontend/src/components/providers/AccessibilityProvider.tsx) - Preferences system
- [Type Definitions](../frontend/src/types/index.ts) - All TypeScript interfaces

---

**Remember**: Every feature you build should be accessible from day 1, not as an afterthought! 🌍✨
