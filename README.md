# Gym & Calisthenics Training App (Frontend)

This is a minimal React + Vite frontend scaffold for the Workout Tracker API defined in `openapi.yml`.

Quick start:

```bash
cd c:/Users/USER/Desktop/Gym
npm install
npm run dev
```

Environment:
- By default the client uses the staging server from the OpenAPI spec. To override, set `VITE_API_BASE` in a `.env` file.
- What is included:
- Basic routing (`/`, `/profile`, `/plans`, `/plans/:planId`, `/exercises`)
- `src/api/client.ts` - small fetch wrapper for the endpoints found in `openapi.yml`
- Starter pages and components to view plans and exercises

Additional pages and features now included:
- Authentication (signup/login) with `AuthProvider` and token refresh handling
- Profile biometrics snapshot storage and server update (`src/pages/Profile.tsx`)
- Create plan flow (`/plans/new`) with active-plan guard
- Exercise logging per-plan (`ExerciseLogger`) and plan detail view
- Exercise detail, history and progress pages
- Progress & analytics viewer (`/progress`)

Notes:
- The app assumes the API described in `openapi.yml` is reachable. If not, many pages will show placeholder messages but local biometrics/history features still work (stored in `localStorage`).

Run (Windows):

```powershell
cd "c:/Users/USER/Desktop/Gym"
npm install
npm run dev
```

If you want, I can:
- Add client-side deterministic plan generation (so app can generate 6-week plans without backend).
- Add charts for progress (using Chart.js or Recharts).
- Implement stricter append-only UI and server-side reconciliation tools.
 
Completed features now in this scaffold:
- Basic auth (signup/login/logout) with token refresh and protected routes
- Profile biometrics snapshots and editable profile values
- Create/view 6-week plans with guard against multiple active plans
- Per-exercise logging (append via API) and exercise history/progress views
- Simple SVG progress chart for exercise progression

If you want all todos fully committed, say "finish todos" and I'll finalize remaining polish: tests, linting, and optional client-side deterministic plan generator.

Next steps I can take for you:
- Implement full plan-creation UI and deterministic client-side generation (if API not available)
- Add authentication UI (signup/login) and token handling flows
- Add logging UI for exercise sets with append-only behavior
- Add analytics and charts for progress

Tell me which one to work on next.
