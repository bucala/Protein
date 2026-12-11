# ProteinDB · SK/CZ

A searchable Slovak and Czech catalog for comparing 25 protein products, their nutrition, prices, photos, and shop links.

## Run & Operate

- `pnpm --filter @workspace/protein-db run dev` — run the web app through its managed Replit workflow
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- The catalog is frontend-only and does not require environment secrets or a database.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

- Search products by name, brand, type, origin, flavor, and package weight.
- Combine origin, protein type, whey, flavor, weight, price, protein percentage, rating, and lactose filters.
- Sort by price, rating, protein percentage, or name.
- Open product details with nutrition facts, flavors, photos, and retailer links.
- Keep the legacy `/protein-db.html` entry available alongside `/`.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
