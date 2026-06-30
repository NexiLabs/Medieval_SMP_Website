export function friendlyError(error: any) {
  if (!error) return null;

  const msg = error.message || "";

  if (msg.includes("media_library")) {
    return "Media Library database is not connected yet. The page is ready; add the Supabase table later.";
  }

  if (msg.includes("support_tickets")) {
    return "Support Tickets database is not connected yet. The page is ready; add the Supabase table later.";
  }

  if (msg.includes("does not exist") || msg.includes("schema cache")) {
    return "This backend table is not created yet. Add the Supabase SQL later.";
  }

  if (msg.includes("permission denied")) {
    return "Database permissions are not ready yet. Add the Supabase RLS policy later.";
  }

  return msg || "Unknown database error.";
}
