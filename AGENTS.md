<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (DUS website)
- Site photos live in `public/media/`; field photos are registered once in `realPhotos` (src/lib/verified-reports.ts) with source credit. Why: provenance stays in one place.
- Every visible string goes through `tr()` / `<T d="English" />`; the English text is the key and its Bangla lives in `src/lib/bn.ts`. Why: the language toggle switches the whole site and `src/test/i18n.test.ts` checks Bangla coverage.
- The chosen language is a cookie read by `getLang` in the root loader. Why: no flash of English.
- Site styling is Bootstrap template CSS in public/vendor plus prefixed classes in src/styles.css; follow that instead of Tailwind utilities. Why: sections stay consistent.
- Admin mirrors the QMEP admin: dashboard tabs in `_authenticated/admin.tsx`, on-page editor in `_authenticated/admin_.pages.$page.tsx`, business tables in `components/admin/Business.tsx`. Why: owner wants both admins identical, only DUS info differs.
- Page bodies live in `src/components/site/pages/*` and route files only add head(); new pages must be added to `editorPages` and `sitePages`. Why: the page editor renders the same components.
- Edits are stored in `site_content` as `text:<English>` (en+bn), `image:<field>` and `list:faqs` (JSON); `<T>` and `<Img>` become editable inside `EditContext`. Why: one content model for site, dashboard and page editor.
- Admin sign-in is username/password (default admin/admin123, changeable in Account tab) stored hashed in `admin_credentials`, with an encrypted cookie session (`ADMIN_SESSION_SECRET`); all admin data goes through `adminDb`/`adminUpload` server functions in `src/lib/admin.functions.ts`, which check the session. Why: owner wants the QMEP-style login.
- Uploaded images go to the private `site-media` bucket under `uploads/` and are served via `/api/public/media/*`. Why: no public buckets needed.
- Server code reads `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_SESSION_SECRET` from the host's environment; admin functions and `/api/public/media/*` need the service key. Why: any host other than Lovable must supply these, and the service key is not obtainable from Lovable Cloud.
