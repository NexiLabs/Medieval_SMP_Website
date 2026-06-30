import { supabase } from "@/lib/supabase";

export default async function DatabaseTestPage() {
  const { data, error } = await supabase
    .from("news")
    .select("*")
    .limit(5);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Database</span>
        <h2>Supabase Connection Test</h2>
        <p>This page checks if the website can read from Supabase.</p>
      </div>

      <div className="card">
        <h3>Status</h3>
        {error ? (
          <p>❌ Error: {error.message}</p>
        ) : (
          <p>✅ Connected successfully. News rows found: {data?.length ?? 0}</p>
        )}
      </div>
    </main>
  );
}
