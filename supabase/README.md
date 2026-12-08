# Database

Medicina's tables live in the shared Supabase project flywheel-core (`chgwirzbpspoaoposuwg`).
Its only schema history is **letokruh/flywheel `supabase/migrations/`** (medicina's table:
`20261111120000_medicina_requests.sql`, moved there on 2026-12-07). A schema change is a new file
there, applied by that repo's "Apply a database migration" workflow, which Pavol approves.
`tests/` here checks the live rules (read-only; the SQL rolls itself back).
