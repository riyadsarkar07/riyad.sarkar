# Portfolio audit — 2026-11-30

Baseline: f81751344353f3eed0444b40b581960dd73deb78 (main). Static repository review only; no production access, data modification or deployment.

## Inventory and dependency boundary
- Next 15 App Router, React 19, TS, Tailwind, Radix, Motion, Lenis, Three/R3F, Supabase SSR, Zod. package.json scripts: dev/build/start/lint/typecheck. No npm test script.
- app/page.tsx imports 16 sections; layout imports global providers, loader, tilt, noise, progress and marketing chrome. Existing portrait asset public/profile.webp and CV file exist; identity and CV contents not independently verified.
- app/(auth), app/auth/callback, app/dashboard, app/admin, app/track: preserve; middleware and server layouts rely on getUser, is_admin and staff_role RPC. Marketing chrome already excluded from most portal paths.
- Contact and consultation components depend on session, schema, server actions, public booking/email-ticket RPCs, Resend/EmailJS, timeout and rate limits. Preserve existing payloads, service IDs, schemas, notifications and tracking. Do not globally delete dependencies used by these routes.
- Inspected package.json, README, app/page.tsx, layout.tsx, template.tsx, globals.css, middleware.ts, next.config.ts, app/admin/layout.tsx, dashboard/layout.tsx, lib/supabase/middleware.ts, lib/seo.ts, app/sitemap.ts, app/opengraph-image.tsx, app/blog routes, privacy, contact/consultation pages/components/actions, data/content.ts, navbar/footer/portfolio-chrome, providers, theme toggle, sound-toggle, i18n excerpts, use-lenis, rate-limit, .env.example variable names, CI workflow and chat queue test, three migration excerpts. Git tree enumerated routes, tests, migrations and assets.

## Content classification
- VERIFIED (repository evidence only): public portfolio source and technical stack; existing login, contact and booking route implementations. Not evidence of successful client recovery or independent security review.
- UNVERIFIED: 500+ recoveries, 99% success, 8+ years, 100+/120+ clients, 25+ countries, 4.9/5, verified professional, Meta Verified Partner Network, named testimonials, logos, generic credential verification URLs, awards/achievement counts, skill ratings, live status and claimed turnaround. Hide from marketing; do not treat existing source as verification. OG image contains 500+/99%; article CTA claims 72h.
- NEEDS OWNER CONFIRMATION: employer/training names and dates; actual credential-specific URLs, consent, CV accuracy, service scope and social identity, client case evidence and retention policy. Repository has no validated client cases in inspected data. Existing article dates are repository dates, not verified author history.
- SAFE GENERAL STATEMENT: authorised recovery paths, ownership evidence, incident triage, MFA and account hardening; no guarantees or platform affiliation. Owner-supplied brief approves this positioning.

## Security baseline (partial static audit)
- Middleware redirects unauthenticated dashboard/admin/appointments; admin and dashboard server layouts independently authenticate, admin calls role RPCs. No auth change planned.
- Initial migration enables RLS on profiles, admin_emails, appointments, appointment_files, support_tickets/messages/files, notifications, settings; booking migration enables RLS on consultation_bookings, email_tickets and replies. Staff migration changes chat policy and revokes anon access to several staff tables, restricts RPC EXECUTE to authenticated. This is not confirmation of deployed policies, grants, all RPC authorization or cross-user isolation. Review all migrations and test anon/user A/user B/staff/admin in isolated database before release. No migration planned.
- Existing headers nosniff, SAMEORIGIN, referrer, permissions, COOP; no CSP found. Evaluate report-only in isolated environment with Next scripts, Supabase, email and assets; no enforcement change.
- Contact/consultation actions use Zod safeParse, RPC persistence, escaping and rate/duplicate checks; rate-limit maps are process-local (not durable/distributed). Review RPC permissions, upload bounds and logs separately; avoid production test submissions.
- Privacy claims require validation against retention, actual storage permissions and processors. Do not assert legal compliance.
- Existing CI .github/workflows/live-support-checks.yml runs npm ci, typecheck, lint, Node chat test and build on PR to main. No Playwright/axe installed. Local network DNS prevents git clone; no measured baseline for Lighthouse, bundles, Web Vitals or runtime accessibility. CI results required before release.

## Owner checklist
Approved sanitised work/case evidence, project attribution/repo links, credential IDs and direct verification, employer/training dates, testimonial consent, verified affiliations, final CV, actual service scope, retention and deletion policy, public contact and social links, article dates/references. Never publish client identifiers or secrets.
