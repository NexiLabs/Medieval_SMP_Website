import { supabase } from "@/lib/supabase";
import AdminShell from "@/components/admin/AdminShell";
import AdminStatCard from "@/components/admin/AdminStatCard";
import RecentActivity from "@/components/admin/RecentActivity";
import NotificationPanel from "@/components/admin/NotificationPanel";
import AdminSearch from "@/components/admin/AdminSearch";

async function count(table: string) {
  const { count } = await supabase.from(table).select("*", { count: "exact", head: true });
  return count ?? 0;
}

export default async function AdminPage() {
  const news = await count("news");
  const suggestions = await count("suggestions");
  const kingdoms = await count("kingdoms");
  const events = await count("events");
  const gallery = await count("gallery");
  const analytics = await count("analytics");

  const { data: activity } = await supabase
    .from("analytics")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5);

  return (
    <AdminShell>
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Welcome Back, Nexi</h2>
        <p>Manage Medieval_SMP from your mobile control panel.</p>
      </div>

      <AdminSearch />

      <br />

      <div className="grid">
        <AdminStatCard icon="🟢" title="Realm Status" value="Online" label="Manual status" href="/admin/settings" action="Edit Settings" />
        <AdminStatCard icon="📰" title="News" value={news} label="Articles" href="/admin/news" action="+ Add Article" />
        <AdminStatCard icon="💡" title="Suggestions" value={suggestions} label="Submissions" href="/admin/suggestions" action="Review" />
        <AdminStatCard icon="👑" title="Kingdoms" value={kingdoms} label="Registered" href="/admin/kingdoms" action="Manage" />
        <AdminStatCard icon="📅" title="Events" value={events} label="Scheduled" href="/admin/events" action="+ Create Event" />
        <AdminStatCard icon="🖼" title="Gallery" value={gallery} label="Screenshots" href="/admin/gallery" action="Upload" />
        <AdminStatCard icon="📊" title="Analytics" value={analytics} label="Page views" href="/admin/analytics" action="View Analytics" />
      </div>

      <br />

      <div className="grid">
        <NotificationPanel suggestions={suggestions} events={events} />
        <RecentActivity items={activity || []} />
      </div>
    </AdminShell>
  );
}
