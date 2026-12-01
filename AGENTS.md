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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project rules (SKEEDO site)

- Brand spelling is SKEEDO (matches the official logo); logo files are `src/assets/logo-{light,dark}.webp`, used only through `Logo`.
- Scroll-linked parallax uses GSAP via `Parallax` (loaded in the browser only); reveals and UI motion use Framer Motion. Why: one owner per element avoids transform conflicts.
- The "Verified B2B buyer" badge renders only for testimonials with `verified: true`. Why: sample reviews must never look verified.

- Frontend only: no backend, database, auth or payment code. Why: the brief scopes this to UI with mock data.
- All copy and mock data live in `src/data/*`; components never hard-code company facts. Why: placeholders must be replaceable in one place.
- Unverified content (stats, products, certificates, testimonials, contact details) stays flagged as sample/demo in data and UI. Why: the brief forbids presenting invented facts as real.
- B2B catalogue only: no cart, checkout, prices or buy actions; product actions are View Details and Request Bulk Quote.
- `EnquiryForm` must say nothing was sent until real delivery is wired. Why: a success message without delivery misleads visitors.
- Shared sections go in `src/components/site`, homepage sections in `src/components/home`; filters and search use URL search params.
- Colors come from semantic tokens in `src/styles.css`; no raw color classes in components.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
