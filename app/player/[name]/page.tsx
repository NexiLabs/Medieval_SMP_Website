export default function PlayerProfile({ params }: { params: { name: string } }) {
  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Player</span>
        <h2>{decodeURIComponent(params.name)}</h2>
        <p>Public Medieval_SMP player profile.</p>
      </div>

      <div className="grid">
        <div className="card center"><h3>👤 Profile</h3><p>Discord/avatar integration coming later.</p></div>
        <div className="card center"><h3>👑 Kingdom</h3><p>No kingdom linked yet.</p></div>
        <div className="card center"><h3>🏆 Achievements</h3><p>Coming soon.</p></div>
        <div className="card center"><h3>📸 Screenshots</h3><p>Player uploads coming soon.</p></div>
      </div>
    </main>
  );
}
