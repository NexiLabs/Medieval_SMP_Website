export default function NotificationPanel({
  suggestions,
  events,
}: {
  suggestions: number;
  events: number;
}) {
  const total = suggestions + events;

  return (
    <div className="card">
      <h3>🔔 Notifications</h3>
      <p>{total} item(s) may need attention.</p>

      <ul className="adminList">
        <li>💡 {suggestions} suggestion(s) waiting for review</li>
        <li>📅 {events} event(s) currently scheduled</li>
      </ul>
    </div>
  );
}
