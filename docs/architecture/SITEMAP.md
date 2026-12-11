# Application Sitemap — Executive Meridian

| Route Path | Page Component | Access | Layout | Data Services | Primary Outbound Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `HomePage.tsx` | Public | `Layout` (2-tier Header + Footer) | `homeService`, `internshipsService`, `jobsService`, `coursesService`, `taxonomyService` | `/internships`, `/jobs`, `/courses`, `/big-courses` |
| `/internships` | `InternshipsPage.tsx` | Public | `Layout` + Horizontal `OpportunityFilterBar` | `internshipsService`, `taxonomyService` | `/internships/:id`, `/` |
| `/internships/:id` | `InternshipDetailPage.tsx` | Public | `Layout` (Detail Brief + Sticky Action Panel) | `internshipsService` | `/internships` |
| `/jobs` | `JobsPage.tsx` | Public | `Layout` + Horizontal `OpportunityFilterBar` | `jobsService`, `taxonomyService` | `/jobs/:id`, `/` |
| `/jobs/:id` | `JobDetailPage.tsx` | Public | `Layout` (Detail Brief + Sticky Action Panel) | `jobsService` | `/jobs` |
| `/courses` | `CoursesPage.tsx` | Public | `Layout` + `CoursesGrid` | `coursesService` | `/courses/:id`, `/big-courses` |
| `/courses/:id` | `CourseDetailPage.tsx` | Public | `Layout` (Syllabus + Instructor Meta) | `coursesService` | `/courses` |
| `/big-courses` | `BigCoursesPage.tsx` | Public | `Layout` + `BigCoursesGrid` | `coursesService` | `/big-courses/:id`, `/courses` |
| `/big-courses/:id` | `BigCourseDetailPage.tsx` | Public | `Layout` (Cohort Track Detail) | `coursesService` | `/big-courses` |
| `/login` | `LoginPage.tsx` | Guest-Only | `Layout` + Centered Auth Card | `authService`, `AuthContext`, `ToastContext` | `/register`, `/` |
| `/register` | `RegisterPage.tsx` | Guest-Only | `Layout` + Centered Auth Card | `authService`, `AuthContext`, `ToastContext` | `/login`, `/` |
| `/404` & `*` | `NotFoundPage.tsx` | Public | `Layout` | — | `/` |
