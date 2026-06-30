import Dashboard from "@/components/Dashboard";

export default function DashboardPage() {
  return (
    <main>
      <Dashboard />

      <section className="section">
        <div className="sectionTitle">
          <span className="badge">Dashboard</span>
          <h2>Community Overview</h2>
          <p>Live integrations will be added later.</p>
        </div>

        <div className="grid">
          <div className="card"><h3>Discord Members</h3><p>Coming soon.</p></div>
          <div className="card"><h3>Suggestions</h3><p>Connected through Discord webhook.</p></div>
          <div className="card"><h3>Website Status</h3><p>Online through Vercel.</p></div>
        </div>
      </section>
    </main>
  );
}
