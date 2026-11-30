# Evidence-first portfolio review — 2026-11-30

Baseline: f81751344353f3eed0444b40b581960dd73deb78. This is a branch-only, source-level refactor. No deployment, production database access, migration, or changes to auth/RPC/server actions.

## Audit and content integrity
- VERIFIED (source exists, not runtime verification): portfolio repository, middleware and admin route gate, Supabase-backed booking/contact actions, existing queue tests, portrait asset path.
- UNVERIFIED: 500+ recovery, 99% success/satisfaction, 8+ years, 100+/120+ clients, 25+ countries, ratings, named testimonials, skill scores, all six credentials (generic issuer URLs), claimed Meta partner network, employers/experience dates and generated gallery. Removed from public composition; legacy typed arrays emptied. Existing source history remains.
- NEEDS OWNER CONFIRMATION: CV and its contents (CTA withheld), credentials and verification links, genuine consented testimonials, employment dates, case evidence and outcome, actual scope, social links, writing approval and retention policy. Existing public CV asset retained; review its contents before publishing the link or release.
- SAFE GENERAL STATEMENTS: authorisation first, official recovery routes, no guarantees, MFA and session hygiene; owner-supplied practice positioning.
- One technical project documents actual repository artefacts; no invented recovery incident.
- Existing six article slugs preserved with neutral editorial revisions, review status and reference destinations; noindex on article drafts. Source URLs and owner authorship/publication dates require owner verification before release; existing dates explicitly labelled repository dates. Article JSON-LD deferred pending approval.
- Legacy services data retained for compatibility with portal and historical booking records; public service cards and consultation choices use five scoped offerings.

## Dependency and backend map
Root Providers supplies theme, i18n, toasts, tooltip and reduced-motion support; SoundProvider retained for compatibility but default disabled. Navbar/footer use portfolio chrome exclusion for auth/dashboard/admin. Contact/consultation retain original components, schemas, server actions, database RPC, email flow and field structure. Middleware, Supabase clients, auth callback, staff role checks, dashboard/admin, appointments, upload code, integrations and migrations unchanged. HashScroll tolerates null Lenis. Decorative loader, 3D hero, tilt, smooth-scroll mount, noise, scroll progress, dock, command palette, chatbot and sound UI no longer mounted by root; legacy files/dependencies not deleted because usage and build need full validation. Client contact/consultation still use motion and other shared effects.

## Security / privacy
- Source review of middleware and admin layout: unauthenticated protected routes redirect; staff role RPC and admin layout check present. Not a runtime test.
- Initial migration enables RLS on admin_emails, profiles, appointments, appointment_files, support_tickets, support_messages, support_files, notifications and settings; booking migration enables it on consultation_bookings, email_tickets and email_ticket_replies. Staff RLS migration includes staff policies and explicit anon revocations on staff/event tables. Full effective-grant, owner isolation, storage and privileged-function review remains pending on isolated environment.
- Anonymous booking/ticket RPCs and direct insert grants merit spam/rate and ownership review; preserve existing behaviour. Check SECURITY DEFINER search paths and default PUBLIC execute, RPC ownership predicates, two-user read/write isolation, and upload MIME/size/bucket isolation before release.
- Existing header configuration retained; CSP report-only trial needs actual service inventory and a non-production browser test (Next scripts, Supabase, email, image/font paths). No enforcement added.
- Contact action validates Zod, has rate/duplicate checks and escapes email HTML; consultation action also validates and checks date/rate. Verify distributed rate limiting and error handling; no real submissions made.
- Both public forms now warn against passwords/codes and unauthorised requests. Privacy wording identifies documented processors and avoids unsupported retention and storage promises. Owner must approve final legal notice.
- No secrets or environment changes.

## Accessibility / performance
Semantic public headings/landmarks, visible keyboard focus, mobile disclosure menu, skip link, 44px controls, static portrait dimensions, scoped contrast-aware tokens and reduced-motion CSS. No WCAG conformance claim. New homepage server-rendered; removed heavy public mounts, dependencies unchanged. Existing client forms and providers remain. English editorial copy; legacy translation controls/portal language retained, new copy not translated.
Pending: actual 320–1440px, 200% zoom, keyboard menu/focus, contrast and axe checks; Lighthouse and bundle comparison, LCP/INP/CLS. No measured performance result.

## Validation / release gates
Local checkout blocked by DNS. GitHub Actions existing workflow on PR to main runs npm ci, typecheck, lint, Node queue tests and build. New source-level tests in tests/portfolio.test.mjs; run node --experimental-strip-types --test tests/*.test.mjs. Verify workflow results; do not merge until checks pass. Browser/E2E: homepage, links/menu, work route, contact validation without submission, consultation, protected login redirect, login, blog, privacy, terms. No production submissions. No production deployment authorised.
