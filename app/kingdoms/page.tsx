import { supabase } from "@/lib/supabase";
import EmptyState from "@/components/EmptyState";

export default async function KingdomsPage() {
  const { data: kingdoms } = await supabase
    .from("kingdoms")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Kingdoms</span>
        <h2>Kingdoms</h2>
        <p>Live kingdom profiles from the database.</p>
      </div>

      {(!kingdoms || kingdoms.length === 0) ? <EmptyState title="Nothing here yet" text="Content will appear here once staff add it through the admin dashboard." /> : <div className="grid">
        {(kingdoms || []).map((kingdom) => (
          <div className="card" key={kingdom.id}>
            <h3>👑 {kingdom.name}</h3>
            <p>{kingdom.description}</p>
          </div>
        ))}
      </div>}
    </main>
  );
}
