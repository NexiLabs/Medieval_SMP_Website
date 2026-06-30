import { supabase } from "@/lib/supabase";

export default async function NewsPage() {
  const { data: news } = await supabase
    .from("news")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">News</span>
        <h2>Latest News</h2>
        <p>Live updates from the Medieval_SMP database.</p>
      </div>

      <div className="grid">
        {(news || []).map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.content}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
