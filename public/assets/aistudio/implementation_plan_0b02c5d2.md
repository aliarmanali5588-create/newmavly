# Totalum App-Generation Backend Integration for Mavly

Connect Mavly's existing builder interface to the Totalum API so Supabase-authenticated users can launch, iterate on, preview, and publish live full-stack web apps while preserving Mavly's exact UI, themes, SPA routing, build pipeline, and frozen V1 demo showcase.

### User Review & Critical Decisions

> [!IMPORTANT]
> All security, runtime, and product safeguards are locked in:
> - **Supabase Auth & Explicit Server-Side Ownership**: Users authenticate via Supabase Auth, the Express backend verifies Supabase JWTs on every Totalum route, and ownership records persist in Supabase (`totalum_projects` with Row-Level Security). Because the server uses the Supabase service-role client (which bypasses RLS), every server-side query explicitly filters by the authenticated `owner_id` alongside HMAC ownership-proof verification—never relying on RLS alone.
> - **Mandatory Stable `HMAC_SECRET`**: `HMAC_SECRET` is a required server environment variable with zero random runtime fallback. Server startup validates `HMAC_SECRET` immediately and fails safely with a clear diagnostic error if it is absent or empty.
> - **Preserved Build, SPA Routing & Hosting Runtime**: After inspecting the existing Vite build configuration, package scripts, and asset copy plugin, Express wraps Vite middleware in development and serves the compiled static bundle in production—preserving port `3000`, `HMR` flags, the existing production build, asset serving, and SPA fallback routing for all client paths.
> - **Confirmed Totalum Scope & Defaults**: Full loop (Launch, Follow-up Prompt, Live Build Step Timeline & Iframe Preview, Production Deploy, and Per-User Websites List), `"auto"` tier default with user selector (`auto`, `cheap`, `normal`, `expensive`), and explicit conservative credit caps (`250` development / `50` infrastructure credits monthly) enforced on the server.
> - **Preserved Frontend & Frozen V1 Showcase**: Zero redesign of Mavly's Porcelain + Forest Green / Obsidian Dark UI, zero modifications to frozen V1 sample projects, and strict server-side isolation of `TOTALUM_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `HMAC_SECRET`.

---

### 1. Overview & Core Concept

- **What It Does**: Connects Mavly's preserved frontend shell to Totalum's full-stack app-generation backend through a dedicated Express server proxy. Authenticated Mavly users launch Next.js + SQLite applications on Totalum, track live agent steps and changed files in the Workspace conversation, inspect responsive live previews, iterate with follow-up prompts, and publish to production URLs.
- **Target Audience & Context**: Builders authenticating into Mavly via Supabase who need isolated personal cloud projects without exposing backend API keys or disrupting Mavly's existing V1 sample demos and templates.
- **Key Value**: Preserves 100% of Mavly's existing UI, layouts, exclusive Workspace theme toggle, and `Mavly-Credit-Obsidian.svg` credit visuals while powering real cloud app generation behind verified server safeguards.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Supabase Sign In & Profile Binding**: On the existing Login page, users confirm the age/terms checkboxes and authenticate via Supabase Auth. Their authenticated ID and email populate the Dashboard profile and set `ownerEmail` on every Totalum project launch.
  2. **Project Launch (Dashboard Home)**: Submitting a prompt from the existing Dashboard Home composer (defaulting to `auto` agent tier with selector for `auto`, `cheap`, `normal`, or `expensive`) launches a project via the Express backend with conservative credit caps (`250` dev / `50` infra), records the ownership row in Supabase, and opens the Project Workspace scoped to that `projectId`.
  3. **Live Agent Activity & Iteration (Workspace Left Pane)**: The existing Workspace assistant panel renders a structured Build Progress & Activity card polling `agent/status` and `agent/progress` every 10–12 seconds while active—displaying current stage (`queued`, `thinking`, `working`, `build`, `deploy`, `fixing`, `done`), recent steps, changed files (`create`/`edit`/`delete` + line counts), required secret notices, and retry actions. The bottom composer includes the `auto` / `cheap` / `normal` / `expensive` tier selector and sends follow-up prompts.
  4. **Live Preview Viewport (Workspace Right Pane)**: When Totalum supplies `temporalDevelopmentProjectUrl`, the existing Desktop / Tablet (768px) / Mobile (390px) container renders the live Totalum iframe with header Reload and Open-in-New-Tab integration, graceful retry handling during Totalum's transient post-build `503` update window, and seamless preservation of the existing illustrative preview for frozen V1 sample projects.
  5. **Production Publishing & All Websites**: Clicking Publish in the Workspace header triggers deployment, polls status every 10–12 seconds across `build`, `migration`, `upload`, `probe`, and `fixing`, handles `DESTRUCTIVE_MIGRATION_NEEDS_CONFIRMATION` confirmation explicitly, and surfaces `productionProjectUrl`. All Websites merges user-owned Supabase records with live Totalum project states while keeping frozen V1 demos untouched.
- **Visual Identity & Theme**:
  - Zero redesign of Mavly's interface: preserves Porcelain + Forest Green Light Mode, Obsidian Dark Mode, Workspace-exclusive theme toggle, credit badge widget, existing typography with `tabular-nums`, hairline borders, and unboxed metadata (`·`, `/`).
  - Live progress cards, tier selectors, and deploy status rows reuse Mavly's existing token palette and single-elevation surface hierarchy with clear icon + text state labeling.
- **Interactive Feedback, Loading & Error States**:
  - Covers loading skeletons, `Retry-After` countdown notices, 45-minute polling timeout safeguards with manual resume/refresh, transient preview `503` recovery, insufficient credit/limit alerts, and actionable configuration errors if required backend secrets are unconfigured.

---

### 3. Key Product Decisions & Trade-Offs

- **Mandatory `HMAC_SECRET` Startup Validation (No Random Fallback)**
  - *Chosen Approach*: Require `HMAC_SECRET` in the server environment at process startup and fail safely right away if it is missing or empty, never generating an ephemeral `randomBytes` key.
  - *Why*: Ephemeral fallback keys silently invalidate stored ownership signatures across server restarts or multi-instance deployments, locking users out of projects or creating inconsistent trust boundaries. Fail-fast startup catches misconfiguration before serving traffic.
  - *Alternatives Considered*: Generating an in-memory random fallback secret on boot (explicitly rejected for production stability and signature consistency).

- **Non-Breaking Express + Vite Hosting Integration**
  - *Chosen Approach*: Mount Vite middleware directly inside Express during development (`DISABLE_HMR` and host rules preserved) and serve the compiled static output plus SPA HTML fallback in production, leaving the frontend Vite build pipeline and asset-copying hooks untouched.
  - *Why*: Keeps frontend bundle output, client-side routing (`/dashboard`, `/projectworkspace`, `/adminsh/*`, `/login`, `/terms`, `/privacy`, `/cookies`), and deployment scripts seamless while adding `/api/totalum/*` and `/api/health` routes on the same origin and port `3000`.
  - *Alternatives Considered*: Separate cross-origin API server process (rejected due to CORS/iframe/deployment complexity inside the single-port runtime).

- **Explicit `owner_id` Filtering on Every Server-Side Supabase Query**
  - *Chosen Approach*: Always chain `.eq('owner_id', verifiedUser.id)` on every Supabase service-role read, update, and list operation, and verify the server-signed HMAC proof against `(project_id, owner_id)` before issuing any Totalum API request.
  - *Why*: Because Supabase's service-role key bypasses Row-Level Security, omitting explicit `owner_id` filters would risk cross-tenant access on lookup or list routes. Defense-in-depth combines JWT auth, explicit `owner_id` query filtering, RLS for client access, and stable HMAC verification.
  - *Alternatives Considered*: Relying solely on database RLS rules while querying via service role (explicitly rejected as unsafe).

- **Explicit Conservative Monthly Credit Limits**
  - *Chosen Approach*: Supply explicit conservative monthly limits (`250` development / `50` infrastructure credits per project) on every Totalum launch in the server proxy, clamping any client overrides to safe ceilings.
  - *Why*: Prevents runaway agent spend or idle infrastructure overages versus Totalum's `5,000 / 300` defaults.
  - *Alternatives Considered*: Relying on Totalum's defaults or `null` unlimited caps (rejected due to cost-exposure risk).

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                     MAVLY CLIENT (PRESERVED UI + SPA)                        │
│                                                                              │
│  ┌──────────────┐   ┌───────────────────────┐   ┌─────────────────────────┐  │
│  │  Login View  │   │  Dashboard Shell      │   │  Project Workspace      │  │
│  │ (Supabase    │   │  · Home Prompt Form   │   │  · Conversation + Live  │  │
│  │  OAuth Flow) │   │  · Tier Selector      │   │    Build Step Timeline  │  │
│  └──────┬───────┘   │  · All Websites Grid  │   │  · Composer + Tier Pick │  │
│         │           └───────────┬───────────┘   │  · Live Iframe Preview  │  │
│         ▼                       │               │  · Publish Deploy Pop   │  │
│  ┌──────────────┐               └───────┬───────┴────────────┬────────────┘  │
│  │ Supabase SDK │                       │ Supabase JWT       │               │
│  │ Auth + RLS   │◄──(User-Scoped Read)──┼────────────────────┤               │
│  │ Projects DB  │                       │                    ▼               │
└──┴──────────────┴───────────────────────┼──────────┌─────────────────────────┘
                                          │          │  HTTPS /api/totalum/*
                                          ▼          ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│               EXPRESS SERVER + VITE MIDDLEWARE (PORT 3000)                   │
│                                                                              │
│  [Startup Gate: Validate mandatory HMAC_SECRET -> Fail safely if missing]    │
│                                                                              │
│  ┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────┐  │
│  │ Auth & Ownership     │   │ Budget & Validation  │   │ Totalum Client   │  │
│  │ Middleware           │──▶│ Guard                │──▶│ Proxy & Retry    │  │
│  │ · Verify Supabase JWT│   │ · Conservative Caps  │   │ · Timeout Guard  │  │
│  │ · Explicit owner_id  │   │ · Tier Allowlist     │   │ · Retry-After    │  │
│  │   Supabase Filter    │   │ · Input Sanitization │   │ · api-key Header │  │
│  │ · Stable HMAC Verify │   │                      │   │                  │  │
│  └──────────────────────┘   └──────────────────────┘   └────────┬─────────┘  │
└─────────────────────────────────────────────────────────────────┼────────────┘
                                                                  │
                                                                  ▼
                                                 ┌─────────────────────────────┐
                                                 │ TOTALUM VCAAS API           │
                                                 │ · Launch & Agent Start      │
                                                 │ · Agent Status & Progress   │
                                                 │ · Project Metadata & URLs   │
                                                 │ · Deployments & Status      │
                                                 └─────────────────────────────┘
```

- **Security Safeguards**:
  - Server startup asserts a non-empty `HMAC_SECRET` environment variable and exits safely with a descriptive configuration error if absent—zero random runtime fallback is ever created.
  - `TOTALUM_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `HMAC_SECRET` live strictly in server `process.env` and are never exposed to client code or browser responses.
  - Every protected backend route verifies the caller's Supabase JWT, filters all Supabase service-role queries explicitly by `.eq('owner_id', verifiedUser.id)`, validates stable HMAC ownership proofs, and restricts dynamic preview/production URLs to `https:` origins while leaving frozen V1 demo state untouched.

- **Data Model & State**:
  - **Supabase `totalum_projects` Ownership Table (with RLS `auth.uid() = owner_id`)**: Stores `id`, `project_id`, `requested_project_id`, `owner_id`, `owner_email`, `ownership_hmac`, `label`, `description`, `default_tier`, `credit_limits`, `agent_status`, `preview_url`, `production_url`, `deployment_status`, `last_build_error`, `created_at`, `updated_at`.
  - **Active Run & Deployment State (Workspace Client State)**: `{ runId, agentStatus, progressStage, progressSteps, changedFiles, buildResult, secretsNeeded, creditsSpent, previewStatus, previewUpdatingRetryCount, deployStatus, deployStep, deployErrorDetails }`.
  - **Frozen Sample Projects**: Unmodified V1 client state cleanly segregated from live Supabase/Totalum records.

- **Interactive Component & State Mapping**:
  - **Dashboard Home Composer**: Validates prompt, tier (`auto` default), and attachments -> requires active Supabase session -> posts to `/api/totalum/projects/launch` with Supabase JWT -> backend verifies JWT, injects `ownerEmail` + conservative limits (`250` / `50`), signs `HMAC_SECRET` ownership proof, inserts row scoped to `owner_id` in Supabase -> opens Workspace for `?project=<projectId>`.
  - **Workspace Lifecycle & Polling Controller**: Loads project metadata via `/api/totalum/projects/:projectId` (verified via JWT + explicit `owner_id` lookup + HMAC proof) -> polls `agent/status` and `agent/progress` every 10–12 seconds while active (respecting `Retry-After` and 45-minute timeout cap) -> updates build step timeline & file list in Conversation and refreshes the live Totalum iframe in Preview Pane upon completion.
  - **Workspace Header Publish Flow**: Triggers deployment, polls deployment status every 10–12s, prompts explicit confirmation if `DESTRUCTIVE_MIGRATION_NEEDS_CONFIRMATION` occurs, and updates user-owned Supabase record (filtered explicitly by `owner_id`) and UI with `productionProjectUrl`.
  - **All Websites Grid & Search**: Queries Supabase scoped to the authenticated user and merges live metadata from `/api/totalum/projects` filtered strictly on the server by `owner_id` owned IDs, keeping frozen V1 sample projects intact.
