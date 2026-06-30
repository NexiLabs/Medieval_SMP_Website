import { supabase } from "@/lib/supabase";
import EmptyState from "@/components/EmptyState";

export default async function GalleryPage() {
  const { data: gallery } = await supabase
    .from("gallery")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Gallery</span>
        <h2>Realm Gallery</h2>
        <p>Live screenshots uploaded through the admin dashboard.</p>
      </div>

      {(!gallery || gallery.length === 0) ? (
        <EmptyState title="No screenshots yet" text="Gallery uploads will appear here once staff add them." />
      ) : (
        <div className="grid">
          {gallery.map((item) => (
            <div className="card" key={item.id}>
              <h3>{item.title}</h3>
              <p><b>{item.category || "Gallery"}</b></p>
              {item.image && <img src={item.image} alt={item.title} className="adminImage" />}
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
