# CareerSync frontend

React + TypeScript + Vite frontend for the CareerSync Spring Boot backend.

## Features
- Supabase email/password login and signup
- Persistent Supabase sessions and automatic token refresh
- Protected application routes
- Attach Supabase access tokens to Spring Boot API requests
- List companies followed by the current user
- Add and remove followed companies
- List opportunities and filter them client-side by experience
- User profile from `GET /users/me`
- Responsive desktop and mobile layout

## 1. Install and run

```bash
npm install
```

Copy `.env.example` to `.env`, then set the Supabase project URL and publishable key. Restart the Vite server after changing environment variables.

```bash
npm run dev
```

Open http://localhost:5173.

## 2. Supabase setup

1. Create or open your Supabase project.
2. Copy the Project URL and the **publishable** key (`sb_publishable_...`) from Project Settings → API Keys.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env`.
4. In Authentication → URL Configuration, set the Site URL to your deployed frontend URL and add these Redirect URLs:
   - `http://localhost:5173/**`
   - `https://career-sync-two-azure.vercel.app/**`
5. Configure email confirmation under Authentication → Providers → Email according to whether you want users to confirm their email before signing in.

Only the publishable key belongs in the frontend. Never put a Supabase secret or service-role key in a `VITE_` variable.

## 3. Backend authentication contract

The frontend signs users in and registers users through Supabase Auth. Supabase issues an access-token JWT. The Axios client sends it to Spring Boot as:

`Authorization: Bearer <supabase-access-token>`

The backend must validate Supabase-issued JWTs and use the JWT `sub` claim as the authenticated user's stable ID. The current frontend profile contract still expects the backend's `GET /users/me` response to contain `keycloakId`; this name is retained for compatibility with the existing CareerSync backend even if it stores a Supabase user ID.

The frontend does not connect directly to PostgreSQL. User-row persistence and any separate Supabase database connection must be implemented/configured in the backend. Existing company, opportunity, scraping, and Neon-backed application functionality is not changed by this frontend migration.

## 4. Backend API contracts used

| Method | Path | Purpose |
|---|---|---|
| GET | `/companies` | Current user's followed companies |
| POST | `/companies` | Subscribe to company IDs; body `{ "companyIds": [1, 2] }` |
| DELETE | `/companies/{id}` | Remove a followed company |
| GET | `/opportunities` | Opportunities belonging to followed companies |
| GET | `/users/me` | Current user's profile |
| GET | `/companies/available` | Global company catalogue used by the company picker (if implemented) |

The API base URL defaults to `http://localhost:8080/api`. Set `VITE_API_BASE_URL` for deployment.

## 5. Email confirmation and redirects

Signup sends an email confirmation when email confirmation is enabled in Supabase. The confirmation link returns to `/login`. Add the local and deployed frontend redirect patterns to Supabase's Redirect URLs allow-list. If confirmation is disabled, signup can establish a session immediately.

## 6. Build

```bash
npm run build
```
