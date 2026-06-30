import { supabase } from "@/lib/supabase";
import AdminShell from "@/components/admin/AdminShell";

export default async function AnalyticsPage() {
  const { data } = await supabase
    .from("analytics")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  const views = data || [];

  const pageCounts = views.reduce((acc: Record<string, number>, item: any) => {
    const page = (item.value || "unknown").split("|")[0].trim();
    acc[page] = (acc[page] || 0) + 1;
    return acc;
  }, {});

  return (
    <AdminShell>
      <div className="sectionTitle">
        <span className="badge">Analytics</span>
        <h2>Website Analytics</h2>
        <p>Recent page views and site activity.</p>
      </div>

      <div className="grid">
        {Object.entries(pageCounts).map(([page, count]) => (
          <div className="card center" key={page}>
            <h3>{page}</h3>
            <h2 className="statValue">{count}</h2>
            <p>views</p>
          </div>
        ))}
      </div>

      <br />

      <div className="card">
        <h3>Recent Page Views</h3>
        <div className="activityList">
          {views.map((view) => (
            <div className="activityItem" key={view.id}>
              <b>{view.event}</b>
              <p>{view.value}</p>
              <small>{view.created_at}</small>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
