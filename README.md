# UniPlanner

UniPlanner is an AI-assisted portfolio dashboard that helps high school students prepare competitive university applications. Students can store coursework, grades, standardized scores, extracurricular activities, achievements, and personality insights, then receive personalized recommendations on how to improve their application profile.

## Features

- **Guided onboarding workflow** to collect academic background, interests, and personality prompts.
- **Analytics dashboard** with GPA progress, program readiness, and target school match scores.
- **Portfolio manager** for courses, standardized tests, extracurriculars, and achievements.
- **Target comparison** to highlight gaps between the student and each university's expectations.
- **AI-inspired recommendations** that prioritize areas to improve.
- **Opportunities + university catalog** for discovering programs, scholarships, and tuition insights.

## Tech Stack

- React 18 + TypeScript (Vite)
- Tailwind CSS v3 for styling
- React Router DOM for navigation
- Supabase client bootstrapped for future data storage
- Lucide Icons for consistent iconography

## Architecture

UniPlanner follows clean architecture principles with:
- **Domain models**: Entity classes for User, Course, University, etc.
- **Services**: Business logic separated into single-responsibility services
- **ViewModels**: Coordinate data flow between services and components
- **Feature-based structure**: Each major feature has its own folder

All components are class-based React components following OOP principles.

## Color Palette

Professional palette based on color theory:
- **Primary (Navy Blue)**: Trust, professionalism, education
- **Secondary (Teal)**: Growth, opportunity
- **Accent (Amber)**: Achievements, highlights
- No gradients or emojis - clean, professional design with icons

## Getting Started

```bash
npm install
npm run dev
```

The app will start at `http://localhost:5173`

### Optional: Supabase Integration

Copy `.env.example` to `.env` and add your Supabase credentials if you want to persist data:

```bash
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

## Routes

- `/` - Landing page
- `/auth` - Sign in/Sign up
- `/onboarding` - Multi-step onboarding flow
- `/dashboard` - Main dashboard
- `/portfolio` - Manage courses, scores, activities, awards
- `/targets` - Target universities with match analysis
- `/recommendations` - AI-powered improvement recommendations
- `/opportunities` - Browse scholarships and programs
- `/universities` - University catalog browser
