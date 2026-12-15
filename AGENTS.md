# Umeli repository rules

## Scope and safety

- Read `CODEX_HANDOVER.md` before changing the project.
- Implement only the requested phase.
- Never silently change authentication, roles, payments, identity rules, traditional-authority approval rules, legal wording, production environment variables or Row Level Security.
- Keep municipal and traditional-authority geography as overlapping systems.
- Never claim that Umeli determines ownership, legal title or legal validity.
- Never commit secrets or expose service-role credentials to the browser.

## Coding conventions

- Use TypeScript strict mode and avoid undocumented `any`.
- Validate external input with shared schemas.
- Prefer small modules, explicit errors and accessible interfaces.
- Keep third-party services behind replaceable interfaces.
- Preserve source history and version significant records.

## Required checks

Run before handing off a completed change:

```text
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Repository conventions

- Application routes: `app/`
- Shared UI: `components/`
- Feature modules: `features/`
- Shared services and validation: `lib/`
- Supabase migrations, seed data and functions: `supabase/`
- Tests: `tests/`
- Project documentation: `docs/`
- Static public files: `public/`
- User-facing generated data artifacts: `outputs/`

Database migrations must include a clear description. Material architectural decisions require an Architecture Decision Record.

## Mandatory Stage 1 and 2 design rules

- First optimise for the strategic goal: research user needs, comparable implementations, economics, behavioural science, risk and alternatives. Only then simplify implementation. Do not choose an ineffective strategy merely because it is easy to build.
- Prefer a modular application, minimal dependencies and one operations dashboard. Design for one junior operations employee for the first six months; automate routine low-risk work and route exceptions to appropriate support.
- Target four meaningful navigation actions to reach primary user objectives; measure task completion with representative users. Do not bypass legal, accessibility or security controls to meet a click target.
- Use Modern Web Guidance, browser Baseline, WCAG 2.2 AA, Core Web Vitals and OWASP guidance as review criteria. Record evidence and unresolved gaps; do not claim independent approval without an independent reviewer.
- Preserve historical location records while reconciling Census 2022 and current official geography; never infer missing jurisdictions.
- Stage 2 listings may optionally include seller-reported road access and local authority information (traditional, municipal, both, other or unknown). Omission must never block publication. Public-facing official names may be displayed as seller-provided, not verified or endorsed; do not publish private contact details or identity numbers. No separate routine approval workflow for these optional fields. Allow reporting of incorrect or abusive submissions.
- Marketing research must test affordability, pricing and consumer patterns; behavioural design must reduce cognitive burden without manipulation.
- Escalate material expenditure, legal/privacy policy, institutional governance, hosting jurisdiction and production launch decisions. Do not activate payments, real personal-data collection or production infrastructure without approval.

## Evidence-led development and periodic external assessment

- Build nationally, pilot locally, learn from actual usage and prioritise development based on evidence. Essential security, legal and reliability controls remain proactive.
- External consultants are periodic advisory reviewers at crucial milestones, not internal developers or permanent operations staff. Record their evidence, alternatives, recommendations, impact and internal team responses. Do not claim actual independent review without an independent reviewer.
- Design privacy-minimising first-party product analytics according to docs/product-intelligence.md. Detect three intentional submitted searches in a rolling five-minute window as a friction signal, not proof of failure. Exclude autocomplete keystrokes, retries and automatic requests. Prioritise repeated unsuccessful queries, unresolved demand, abandonment, task completion and performance.
- Keep product analytics separate from security logs. Do not enable persistent live behavioural collection before privacy, retention, access and hosting decisions are approved. Use synthetic events for development and acceptance tests.
