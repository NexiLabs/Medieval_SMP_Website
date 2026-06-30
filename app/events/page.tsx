import { supabase } from "@/lib/supabase";
import EmptyState from "@/components/EmptyState";

export default async function EventsPage() {
  const { data: events } = await supabase
    .from("events")
    .select("*")
    .order("event_date", { ascending: true });

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Events</span>
        <h2>Events</h2>
        <p>Live event schedule from the database.</p>
      </div>

      {(!events || events.length === 0) ? <EmptyState title="Nothing here yet" text="Content will appear here once staff add it through the admin dashboard." /> : <div className="grid">
        {(events || []).map((event) => (
          <div className="card" key={event.id}>
            <h3>📅 {event.title}</h3>
            <p>{event.description}</p>
            <p><b>{event.event_date}</b></p>
          </div>
        ))}
      </div>}
    </main>
  );
}
