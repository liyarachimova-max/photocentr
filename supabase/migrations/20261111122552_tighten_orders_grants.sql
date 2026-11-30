/*
# Tighten orders table privileges to INSERT-only

The orders table is a public submission endpoint on a no-auth site. Visitors
only need to INSERT orders; reading/managing them is done by staff in the
Supabase dashboard (service_role bypasses RLS). Default Supabase grants gave
anon/authenticated SELECT/UPDATE/DELETE on the table. Even though no
SELECT/UPDATE/DELETE policies exist (so RLS blocks them), remove the extra
grants so least privilege is enforced at both layers.

No schema changes. No data changes.
*/

REVOKE SELECT, UPDATE, DELETE ON orders FROM anon, authenticated;
