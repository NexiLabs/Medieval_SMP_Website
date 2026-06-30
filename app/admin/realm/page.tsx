export default function AdminRealmPage() {
  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Realm Settings</h2>
        <p>Manage public realm status and display settings.</p>
      </div>

      <div className="grid">
        <div className="card"><h3>🟢 Status</h3><p>Online / Maintenance / Offline controls coming soon.</p></div>
        <div className="card"><h3>🎮 Realm Code</h3><p>8dxaCz2oeWhqkpE</p></div>
        <div className="card"><h3>💬 Discord</h3><p>discord.gg/wpYEz5QAV</p></div>
        <div className="card"><h3>📢 MOTD</h3><p>Message of the day editor coming soon.</p></div>
      </div>
    </main>
  );
}
