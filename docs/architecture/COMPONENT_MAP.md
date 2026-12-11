# Component Relationship Map — Executive Meridian

```mermaid
flowchart TB
    App["App (ThemeProvider > AuthProvider > ToastProvider > BrowserRouter)"]
    App --> Layout["Layout"]
    Layout --> Header["Header (Utility Bar + Sticky Nav + Theme Toggle + Auth)"]
    Header --> Cmd["CommandSearchModal (Cmd/Ctrl+K Cross-Resource Search)"]
    Layout --> Main["Suspense Route Pages"]
    Layout --> Footer["Footer"]

    Main --> HomePage --> ExecCards["ExecutiveCards (Row & Card Grid)"]
    HomePage --> Marquee["CompaniesMarquee"]
    HomePage --> SF1["StateFeedback"]

    Main --> InternshipsPage --> FilterBar["OpportunityFilterBar (Horizontal Top Filter Bar)"]
    InternshipsPage --> ExecCards
    InternshipsPage --> SF2["StateFeedback"]

    Main --> JobsPage --> FilterBar
    JobsPage --> ExecCards

    Main --> InternshipDetailPage --> SF3["StateFeedback"]
    Main --> JobDetailPage --> SF4["StateFeedback"]
    Main --> CoursesPage --> ExecCards
    CoursesPage --> Marquee
    Main --> CourseDetailPage --> SF5["StateFeedback"]
    Main --> BigCoursesPage --> ExecCards
    Main --> BigCourseDetailPage --> Marquee
```
