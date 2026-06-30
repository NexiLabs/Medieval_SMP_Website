export default function LeaderboardsPage() {
  const boards = [
    ["👑 Largest Kingdom", "Coming soon"],
    ["🏆 Event Wins", "Coming soon"],
    ["📸 Most Screenshots", "Coming soon"],
    ["💬 Top Suggestions", "Coming soon"],
    ["🕰 Oldest Kingdom", "Coming soon"],
    ["⭐ Most Active Player", "Coming soon"],
  ];

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Leaderboards</span>
        <h2>Realm Leaderboards</h2>
        <p>Track community achievements and rankings.</p>
      </div>

      <div className="grid">
        {boards.map(([title, text]) => (
          <div className="card center" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
