# Data Flow & Centralized API Architecture — Executive Meridian

## Architecture Flow

```mermaid
flowchart LR
    UI["Pages & UI Components"] --> Hook["useAsyncResource Hook (AbortController + Reload)"]
    Hook --> Services["Domain Services (src/services/*)"]
    Services --> Endpoints["src/api/endpoints.ts"]
    Services --> Client["src/api/httpClient.ts (Axios + 5m TTL Cache + In-Flight Dedupe)"]
    Client --> Config["src/api/config.ts (VITE_API_BASE_URL)"]
    Config --> API["https://internships-api.vercel.app/ (json-server)"]
```

## Verified API Endpoints

| Endpoint | Service Method | Pages / Components Consuming | Notes |
| :--- | :--- | :--- | :--- |
| `GET /trending` | `homeService.getTrending()` | `HomePage` | Returns 5 featured slide items |
| `GET /internships` & `/:id` | `internshipsService` | `HomePage`, `InternshipsPage`, `InternshipDetailPage`, `CommandSearchModal` | Supports `?q=`, `?country=`, `?salary_gte=`, `?category=` |
| `GET /jobs` & `/:id` | `jobsService` | `HomePage`, `JobsPage`, `JobDetailPage`, `CommandSearchModal` | Supports `?q=`, `?country=`, `?salary_gte=`, `?category=` |
| `GET /courses` & `/:id` | `coursesService` | `HomePage`, `CoursesPage`, `CourseDetailPage`, `CommandSearchModal` | 9 courses |
| `GET /bigCourses` & `/:id` | `coursesService` | `HomePage`, `BigCoursesPage`, `BigCourseDetailPage` | 7 structured tracks (`/big-courses` route maps here) |
| `GET /categories` | `taxonomyService.getCategories()` | `HomePage`, `OpportunityFilterBar` | 5 category strings |
| `GET /framework` | `taxonomyService.getFrameworks()` | `HomePage`, `OpportunityFilterBar` | 5 developer framework strings |
| `GET/POST /users` | `authService.login()`, `register()` | `LoginPage`, `RegisterPage` | Remote credential query + local `em_registered_users` fallback if Vercel rejects writes |
