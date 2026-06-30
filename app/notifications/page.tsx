export default function NotificationsPage() {
  const notices = [
    ["💡 Suggestions", "New suggestion alerts will appear here."],
    ["🎫 Tickets", "New support ticket alerts will appear here."],
    ["📰 News", "Published article alerts will appear here."],
    ["📅 Events", "Event reminders will appear here."],
  ];

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Notifications</span>
        <h2>Notification Center</h2>
        <p>Realtime notifications will connect when Supabase tables are ready.</p>
      </div>

      <div className="grid">
        {notices.map(([title, text]) => (
          <div className="card" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
