<div align="center">

# 🧠 AI Resume Builder

**An intelligent, full-stack CV builder that generates tailored resumes from job listings using AI.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=flat&logo=typescript)](https://typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat&logo=vite)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3ECF8E?style=flat&logo=supabase)](https://supabase.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-06B6D4?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [Project Structure](#-project-structure) · [Screenshots](#-screenshots)

</div>

---

## 📌 Overview

AI Resume Builder is a web application that allows users to create professional, ATS-friendly CVs with a live preview. It integrates an AI backend that can **automatically generate a fully tailored CV from a job posting URL**, matching the user's saved profile data to the requirements of the target role.

Built as a Final Year Project (FYP) using modern frontend tooling, Supabase for authentication and persistent data storage, and a local AI microservice for intelligent resume generation.

---

## ✨ Features

- **🤖 AI-Powered CV Generation** — Paste a job URL and the AI engine generates a complete, role-tailored CV in seconds
- **📝 Manual CV Builder** — Section-by-section form builder covering Personal Info, Education, Work Experience, Projects, and Skills
- **👁️ Live Preview** — Real-time CV preview that updates as you fill in each section
- **🎨 Multiple Templates** — Four professionally designed themes: Modern, Professional, Creative, and Minimalist
- **📄 PDF Export** — Download your CV as a clean, ATS-compatible PDF using `@react-pdf/renderer`
- **🔐 Authentication** — Full auth flow (Sign Up, Login, Forgot Password, Reset Password) powered by Supabase Auth
- **☁️ Cloud Persistence** — CV data saved to Supabase Postgres; resume syncs across sessions
- **🖼️ Profile Picture** — Upload and crop a profile photo with `react-easy-crop`
- **⚙️ Settings Page** — Manage profile info, CV preferences, and data storage options
- **📱 Responsive Design** — Mobile-friendly layout with dedicated mobile sidebar and bottom navigation

---

## 🛠 Tech Stack

| Layer           | Technology                        |
| --------------- | --------------------------------- |
| Framework       | React 18 + TypeScript             |
| Build Tool      | Vite 5                            |
| Styling         | Tailwind CSS v4, Ant Design       |
| Routing         | React Router DOM v6               |
| Auth & Database | Supabase (Auth + Postgres)        |
| PDF Generation  | @react-pdf/renderer               |
| Animations      | Framer Motion                     |
| UI Components   | Radix UI, Lucide Icons, shadcn/ui |
| AI Backend      | Node.js microservice (port 3001)  |
| Date Handling   | Day.js                            |
| Image Cropping  | react-easy-crop                   |

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn
- A [Supabase](https://supabase.io) project
- The AI backend service running locally (see [AI Service Setup](#-ai-service-setup))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/ai-resume-builder.git
cd ai-resume-builder

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Running the App

```bash
# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

The app will be available at `http://localhost:5173`.

---

## 🤖 AI Service Setup

The AI CV generation feature requires a companion backend service running at `http://localhost:3001`.

**Endpoint used:** `POST /generate-cv`

**Request body:**

```json
{
  "userId": "supabase-user-id",
  "jobUrl": "https://example.com/job-posting"
}
```

**Response:** A complete `CVData` object structured as:

```json
{
  "personalInfo": { ... },
  "education": [ ... ],
  "workExperience": [ ... ],
  "projects": [ ... ],
  "skills": [ ... ]
}
```

> The service scrapes the job listing, retrieves the user's profile from Supabase, and uses an LLM to produce a tailored CV aligned with the job requirements.

---

## 🗂 Project Structure

```
src/
├── core/
│   ├── components/
│   │   └── protected-route.tsx       # Auth guard for protected pages
│   ├── lib/
│   │   └── supabaseClient.ts         # Supabase client initialization
│   └── services/
│       └── auth-services.ts          # signUp, signIn, signOut, resetPassword
│
└── routes/
    ├── route.tsx                     # App-level route definitions
    │
    ├── auth/
    │   └── auth-pages/               # Login, Signup, Forgot/Reset Password
    │
    ├── home/
    │   ├── home.tsx                  # Landing page
    │   ├── components/               # Hero, Features, FAQ, CTA sections
    │   └── static/                   # About, Services, Contact pages
    │
    └── cv-builder/
        ├── CV.tsx                    # Main CV builder page
        ├── types/types.ts            # Shared TypeScript interfaces
        ├── services/                 # Supabase CRUD for each CV section
        ├── templates/                # Template factory, registry, selector
        ├── pdf-templates/            # @react-pdf/renderer PDF layouts
        └── components/
            ├── forms/                # Section-specific input forms
            │   ├── personal-info/
            │   ├── education-info/
            │   ├── work-experience-info/
            │   ├── project-info/
            │   └── skills-info/
            ├── previews/             # Live CV section preview components
            ├── layout/               # Dashboard layout, Sidebar, Profile
            ├── popup/                # GenerateCvModal, Logout, Reset Password
            └── settings/             # Profile, preferences, data storage cards
```

---

## 🎨 CV Templates

| Template         | Description                                  |
| ---------------- | -------------------------------------------- |
| **Modern**       | Clean, contemporary design with blue accents |
| **Professional** | Corporate, formal layout with gold accents   |
| **Creative**     | Bold, artistic design with purple gradients  |
| **Minimalist**   | Simple, clean layout with green accents      |

Each template is available both as a live React preview and as a downloadable `@react-pdf/renderer` PDF.

---

## 🔐 Authentication Flow

| Route                 | Description                     |
| --------------------- | ------------------------------- |
| `/login`              | Email + password login          |
| `/signup`             | New user registration           |
| `/forgot-password`    | Send password reset email       |
| `/reset-password`     | Set new password via email link |
| `/create-cv`          | Protected — requires login      |
| `/create-cv/settings` | Protected — requires login      |

---

## 📊 Database Schema (Supabase)

The app persists all CV data to Supabase Postgres across the following tables:

- `personal_info` — User's contact info, job title, and summary
- `education` — Degree entries with institution, dates, and GPA
- `work_experience` — Employment history with role, company, and achievements
- `projects` — Portfolio projects with technologies and links
- `skills` — Skill categories with individual skill proficiency levels

All records are scoped by authenticated user via Supabase Row Level Security (RLS).

---

## 🤝 Contributing

Contributions are welcome. Please open an issue first to discuss what you'd like to change.

```bash
# Create a feature branch
git checkout -b feature/your-feature-name

# Commit your changes
git commit -m "feat: add your feature"

# Push and open a pull request
git push origin feature/your-feature-name
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
