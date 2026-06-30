import { supabase } from "@/lib/supabase";

export default async function RealmPage() {
  const { count: news } = await supabase.from("news").select("*", { count: "exact", head: true });
  const { count: kingdoms } = await supabase.from("kingdoms").select("*", { count: "exact", head: true });
  const { count: events } = await supabase.from("events").select("*", { count: "exact", head: true });
  const { count: gallery } = await supabase.from("gallery").select("*", { count: "exact", head: true });

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Realm</span>
        <h2>Live Realm Dashboard</h2>
        <p>Overview of Medieval_SMP.</p>
      </div>

      <div className="grid">
        <div className="card center"><h3>🟢 Realm Status</h3><h2>Online</h2><p>Manual status for now.</p></div>
        <div className="card center"><h3>👑 Kingdoms</h3><h2>{kingdoms ?? 0}</h2><p>Registered kingdoms</p></div>
        <div className="card center"><h3>📰 News</h3><h2>{news ?? 0}</h2><p>Published articles</p></div>
        <div className="card center"><h3>📅 Events</h3><h2>{events ?? 0}</h2><p>Scheduled events</p></div>
        <div className="card center"><h3>🖼 Gallery</h3><h2>{gallery ?? 0}</h2><p>Screenshots</p></div>
        <div className="card center"><h3>❤️ Server Health</h3><h2>Stable</h2><p>Website backend online</p></div>
      </div>
    </main>
  );
}
