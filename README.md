# GrowthPilot AI

> AI-driven growth platform for modern SaaS teams — featuring viral prediction, revenue attribution, competitor monitoring, and an AI growth strategist agent.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3-blue?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Vercel AI SDK](https://img.shields.io/badge/Vercel%20AI%20SDK-7.0-black?style=for-the-badge&logo=vercel)](https://sdk.vercel.ai/)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Development](#development)
- [Build & Deploy](#build--deploy)
- [Contributing](#contributing)
- [License](#license)

---

## 🌟 Overview

GrowthPilot AI is a premium SaaS platform designed to help growth teams make data-driven decisions using AI. The platform combines real-time analytics, predictive modeling, and an AI-powered strategist to accelerate business growth.

---

## ✨ Features

### Core Modules

| Module                    | Description                                                                    |
| ------------------------- | ------------------------------------------------------------------------------ |
| **Dashboard**             | Real-time metrics monitoring with interactive charts and AI-generated insights |
| **AI Growth Agent**       | Chat interface for getting strategic recommendations powered by GPT-4o-mini    |
| **Viral Prediction**      | Analyze and predict content viral potential                                    |
| **Competitor Monitoring** | Track competitor activities and identify market opportunities                  |
| **Content Intelligence**  | Content performance analytics and optimization recommendations                 |
| **Revenue Attribution**   | Track revenue sources and ROI across marketing channels                        |

### Key Capabilities

- **Streaming AI Responses**: Real-time AI-generated recommendations
- **Responsive Design**: Optimized for desktop and mobile
- **Dark Mode First**: Premium dark UI with proper contrast ratios (WCAG AA compliant)
- **Analytics Integration**: Vercel Analytics for production telemetry
- **Type-Safe**: Full TypeScript coverage with strict mode enabled

---

## 🛠️ Tech Stack

### Framework & Runtime

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5.7** - Type-safe development

### Styling & UI

- **Tailwind CSS 4.3** - Utility-first CSS framework
- **Shadcn UI (base-nova)** - Component library
- **Lucide React** - Icon library

### AI & Data

- **Vercel AI SDK 7.0** - AI integration toolkit
- **@ai-sdk/openai** - OpenAI model provider
- **Recharts** - Data visualization
- **Class Variance Authority** - Variant management

### DevOps

- **pnpm** - Package manager
- **PostCSS** - CSS transformation
- **Vercel** - Deployment platform

---

## 📁 Project Structure

```
growth-pilot-ai/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── ai-agent/
│   │   │   └── route.ts          # AI agent streaming endpoint
│   │   └── viral-prediction/
│   │       └── route.ts          # Viral prediction API
│   ├── app/                      # App pages (protected routes)
│   │   ├── ai-agent/
│   │   ├── competitor-monitoring/
│   │   ├── content-intelligence/
│   │   ├── dashboard/
│   │   ├── revenue-attribution/
│   │   ├── viral-prediction/
│   │   └── layout.tsx
│   ├── globals.css               # Global styles & Tailwind config
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Index (redirects to /app/dashboard)
├── components/                   # React components
│   ├── dashboard/
│   │   └── metric-card.tsx
│   └── ui/                       # Shadcn UI components
│       └── button.tsx
├── hooks/                        # Custom React hooks
│   └── use-ai-stream.ts
├── lib/                          # Utility functions
│   ├── ai-utils.ts
│   ├── mock-data.ts
│   └── utils.ts
├── public/                       # Static assets
│   ├── apple-icon.png
│   ├── icon-*.png
│   └── *.svg
├── .gitignore
├── components.json               # Shadcn UI config
├── next.config.mjs               # Next.js config
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+
- OpenAI API key

### Installation

1. Clone the repository (if applicable):

```bash
git clone <repository-url>
cd growth-pilot-ai
```

2. Install dependencies:

```bash
pnpm install
```

3. Set up environment variables (see [Environment Variables](#environment-variables) section)

4. Start the development server:

```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

---

## 🔐 Environment Variables

Create a `.env.local` file in the project root:

```env
# OpenAI API Key (required for AI Agent)
OPENAI_API_KEY=your_openai_api_key_here
```

### Required Variables

| Variable         | Description                        | Required |
| ---------------- | ---------------------------------- | -------- |
| `OPENAI_API_KEY` | OpenAI API key for GPT integration | Yes      |

---

## 🔧 Development

### Available Scripts

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run ESLint
pnpm lint
```

### Code Guidelines

- **Component Size**: Keep components < 250 lines
- **Page Size**: Keep pages < 150 lines
- **Spacing**: Use tokenized scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128)
- **No Arbitrary Values**: Avoid arbitrary Tailwind values like `mt-[37px]`
- **Accessibility**: Ensure WCAG AA compliance, proper focus states, and ARIA attributes

---

## 📦 Build & Deploy

### Production Build

```bash
pnpm build
```

### Deployment to Vercel

The project is optimized for Vercel deployment. Simply connect your repository to Vercel and it will automatically deploy on every push.

### Environment Variables in Production

Set environment variables in your Vercel project settings or via Vercel CLI:

```bash
vercel env add OPENAI_API_KEY
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is private and proprietary.

---

## 📞 Support

For support, contact the engineering team.

---

## 📊 Key Metrics (Example)

- **Framework**: Next.js 16 with App Router
- **TypeScript Strict Mode**: Enabled
- **UI Library**: Shadcn UI (base-nova theme)
- **AI Model**: GPT-4o-mini
- **Analytics**: Vercel Analytics enabled in production
