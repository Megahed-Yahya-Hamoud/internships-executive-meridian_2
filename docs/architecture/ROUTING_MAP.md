# Routing & Provider Map — Executive Meridian

## Provider Hierarchy (`src/App.tsx`)

1. `ThemeProvider` (`em_theme_preference`) — Reads initial DOM state and toggles `[data-theme="light" | "dark"]`.
2. `AuthProvider` (`em_auth_user`) — Hydrates candidate account session for Header controls and `GuestOnlyRoute`.
3. `ToastProvider` — Manages bottom-right toast alerts across forms and detail application actions.
4. `BrowserRouter` — Wraps `ScrollToTop`, shared `Layout`, and `React.lazy` `<Routes>`.

## Route Guards & Code Splitting

- Every page component under `src/pages/*` uses `React.lazy(...)` with `<PageFallback />` skeletons inside `<Suspense>`.
- `GuestOnlyRoute` wraps `/login` and `/register`, redirecting signed-in users to `/`.
- Any unrecognized path matches `*` and redirects to `/404` (`NotFoundPage`).
- `vercel.json` rewrites client-side routes to `/index.html` for clean SPA deep linking.
