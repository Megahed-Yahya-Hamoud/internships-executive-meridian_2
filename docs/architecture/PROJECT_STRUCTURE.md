# Project Structure — Executive Meridian

```text
internships-executive-meridian/
├── .env                         # VITE_API_BASE_URL=https://internships-api.vercel.app
├── index.html                   # Zero-FOUC Light/Dark bootstrap + DM Sans / Inter fonts
├── package.json                 # Lean React 18 + Router v6 + Axios + Tabler Icons (port 5174)
├── vite.config.ts               # @/ alias & SWC bundler
└── src/
    ├── main.tsx                 # ReactDOM mount + global.css
    ├── App.tsx                  # Providers (Theme > Auth > Toast) + lazy Routes
    ├── api/
    │   ├── config.ts            # API_CONFIG (baseURL, timeout, cacheTTLMs)
    │   ├── endpoints.ts         # Verified endpoints registry
    │   └── httpClient.ts        # Axios instance, TTL cache, request deduplication, error normalizer
    ├── context/
    │   ├── ThemeContext.tsx     # Light/Dark/OS theme manager (em_theme_preference)
    │   ├── AuthContext.tsx      # Session state (em_auth_user)
    │   └── ToastContext.tsx     # Global toast notification stack
    ├── hooks/
    │   └── useAsyncResource.ts  # Standardized async fetch hook with AbortController
    ├── services/
    │   ├── internshipsService.ts
    │   ├── jobsService.ts
    │   ├── coursesService.ts
    │   ├── homeService.ts
    │   ├── taxonomyService.ts
    │   └── authService.ts
    ├── types/
    │   └── models.ts            # TypeScript domain models
    ├── data/
    │   └── staticContent.ts     # Partner companies, platform stats, executive testimonials, FAQs
    ├── styles/
    │   ├── tokens.css           # [data-theme="light"] & [data-theme="dark"] variables (--em-*)
    │   └── global.css           # Two-tier header, horizontal filter bar, executive row cards, skeletons
    ├── components/
    │   ├── Layout.tsx
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   ├── CommandSearchModal.tsx
    │   ├── OpportunityFilterBar.tsx
    │   ├── ExecutiveCards.tsx
    │   ├── CompaniesMarquee.tsx
    │   └── StateFeedback.tsx
    └── pages/
        ├── HomePage.tsx
        ├── InternshipsPage.tsx
        ├── InternshipDetailPage.tsx
        ├── JobsPage.tsx
        ├── JobDetailPage.tsx
        ├── CoursesPage.tsx
        ├── CourseDetailPage.tsx
        ├── BigCoursesPage.tsx
        ├── BigCourseDetailPage.tsx
        ├── LoginPage.tsx
        ├── RegisterPage.tsx
        └── NotFoundPage.tsx
```

| File | Responsibility | Depends On | Used By | Scope |
| :--- | :--- | :--- | :--- | :--- |
| `src/api/config.ts` | Single `baseURL` (`VITE_API_BASE_URL`), timeout, TTL | `import.meta.env` | `httpClient.ts` | Shared |
| `src/api/endpoints.ts` | Centralized verified API path map | — | All 6 `src/services/*` modules | Shared |
| `src/api/httpClient.ts` | Axios client, 5m GET cache, in-flight dedupe, error mapper | `axios`, `config.ts` | All `src/services/*` modules | Shared |
| `src/services/*` | Feature/domain API adapters | `httpClient.ts`, `endpoints.ts`, `models.ts` | Pages, `OpportunityFilterBar`, `CommandSearchModal`, `AuthContext` | Domain |
| `src/hooks/useAsyncResource.ts` | Standardized loading/error/data hook with `AbortController` | React | Pages & `OpportunityFilterBar` | Shared |
| `src/context/ThemeContext.tsx` | Light/Dark/System theme persistence (`em_theme_preference`) | React Context | `App.tsx`, `Header.tsx` | Global |
| `src/context/AuthContext.tsx` | Candidate session state (`em_auth_user`) | `authService.ts` | `App.tsx`, `Header.tsx`, Auth & Detail Pages | Global |
| `src/context/ToastContext.tsx` | Non-blocking toast alert queue | React Context | `App.tsx`, Auth & Detail Pages | Global |
| `src/components/Header.tsx` | Two-tier utility + executive sticky header + drawer | `ThemeContext`, `AuthContext`, `CommandSearchModal` | `Layout.tsx` | Shared |
| `src/components/OpportunityFilterBar.tsx` | Top horizontal 4-column executive search & filter bar | `taxonomyService`, `useAsyncResource` | `InternshipsPage`, `JobsPage` | Shared |
| `src/components/ExecutiveCards.tsx` | `InternshipRowCard`, `JobRowCard`, `CourseExecutiveCard`, `BigCourseExecutiveCard` | `models.ts` | `HomePage`, Directory Pages | Shared |
| `src/components/CommandSearchModal.tsx` | Keyboard-triggered cross-resource quick finder (`Cmd+K`) | Services (`internships`, `jobs`, `courses`) | `Header.tsx` | Shared |
| `src/components/StateFeedback.tsx` | Skeleton loaders, error retry banner, empty view | — | Directory & Detail Pages | Shared |
