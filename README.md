# ReachInbox Frontend

A production-grade email scheduler dashboard built with React, TypeScript, and Tailwind CSS.

## 📋 Project Overview

This is the frontend for ReachInbox, an AI-driven email scheduling and outreach platform. The application provides a dashboard to:
- Schedule emails at scale
- View scheduled and sent emails
- Manage sender settings and rate limits
- Connect integrations (Slack, etc.)

## 🛠 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router v6** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **@react-oauth/google** - Google OAuth integration

## 📁 Project Structure

```
src/
├── auth/              # 🔐 Authentication module
│   ├── context/       # Global auth state (AuthContext)
│   ├── services/      # API calls (authService, api instance)
│   ├── components/    # Login, OAuth button, route guards
│   ├── types/         # Auth TypeScript interfaces
│   └── utils/         # Token management
│
├── dashboard/         # 📊 Main dashboard module
│   ├── pages/         # Page components
│   ├── components/    # UI components
│   └── hooks/         # Custom hooks
│
├── compose/           # ✉️ Email composer module
│   ├── pages/         # Composer modal/page
│   ├── components/    # Form fields, editors
│   ├── hooks/         # Form state management
│   ├── services/      # Compose API calls
│   ├── types/         # Email/lead types
│   └── utils/         # CSV parser, validators
│
├── common/            # 🛠 Shared components & utilities
│   ├── components/    # Button, Input, Modal, Toast, etc.
│   ├── hooks/         # useToast, useMediaQuery, etc.
│   ├── icons/         # SVG icons
│   └── styles/        # Tailwind config
│
├── types/             # 🔤 Global TypeScript types
├── utils/             # 🔧 Global utility functions
├── App.tsx            # Root component
├── App.css            # Root styles
├── main.tsx           # Entry point
└── index.css          # Global styles with Tailwind
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Then update `.env.local` with your values:
   ```
   REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
   REACT_APP_API_BASE_URL=http://localhost:4000/api
   ```

### Running the Application

**Development server**
```bash
npm run dev
# or
yarn dev
```

The app will open at `http://localhost:3000`

**Build for production**
```bash
npm run build
# or
yarn build
```

**Preview production build**
```bash
npm run preview
# or
yarn preview
```

**Type checking**
```bash
npm run type-check
# or
yarn type-check
```

## 🔐 Authentication Flow

The application uses Google OAuth for authentication:

1. User visits `/login`
2. Clicks "Login with Google"
3. Google SDK provides ID Token
4. Frontend sends token to backend: `POST /api/auth/google`
5. Backend validates and returns access token
6. Frontend stores token in memory
7. Browser auto-manages HttpOnly refresh token cookie
8. User redirected to `/dashboard`

**Token Refresh**: 
- Access token expires after 30 minutes
- Axios interceptor automatically refreshes using HttpOnly cookie
- User never sees "login again" message (seamless experience)

## 📡 Backend Integration

The frontend communicates with the backend at `http://localhost:4000/api`

### Key Endpoints
- `POST /api/auth/google` - Google OAuth login
- `POST /api/auth/refresh` - Silent token refresh
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user
- `GET /api/scheduler/emails` - Fetch scheduled/sent emails
- `POST /api/scheduler/schedule` - Schedule new emails

Ensure the backend is running before starting the frontend development server.

## 🎯 Implementation Status

### ✅ Completed
- [x] Project setup and scaffolding
- [x] Folder structure creation
- [x] Configuration files (Vite, TypeScript, Tailwind)
- [x] Package dependencies

### ⏳ Pending (Awaiting Implementation Start)
- [ ] Auth Module (Context, Service, Login Page, Protected Routes)
- [ ] Dashboard Module (Layout, Tables, Headers)
- [ ] Compose Module (Email composer, CSV upload, scheduling)
- [ ] Common Components (Reusable UI components)
- [ ] Testing and optimization

## 🔧 Configuration Files

- `vite.config.ts` - Vite build configuration with path aliases
- `tsconfig.json` - TypeScript configuration with module path mapping
- `tailwind.config.ts` - Tailwind CSS theme customization
- `postcss.config.ts` - PostCSS configuration for Tailwind
- `.env.example` - Environment variables template

## 📝 Notes

- The app uses **path aliases** for cleaner imports:
  - `@/` → `src/`
  - `@auth/` → `src/auth/`
  - `@dashboard/` → `src/dashboard/`
  - `@compose/` → `src/compose/`
  - `@common/` → `src/common/`
  - `@utils/` → `src/utils/`
  - `@types/` → `src/types/`

- All state management uses **React Context API** (no Redux)
- API calls use **Axios** with interceptors for auth token handling
- Styling uses **Tailwind CSS** for utility-first design

## 🤝 Contributing

- Follow the folder structure conventions
- Use TypeScript for type safety
- Create reusable components in `common/`
- Keep modules isolated and self-contained

## 📄 License

[Add your license here]

---

**Status**: ✅ Setup complete. Ready for auth module implementation when approved.
