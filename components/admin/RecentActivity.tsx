export default function RecentActivity({ items }: { items: any[] }) {
  return (
    <div className="card">
      <h3>📝 Recent Activity</h3>

      {items.length === 0 ? (
        <p>No activity yet.</p>
      ) : (
        <div className="activityList">
          {items.map((item) => (
            <div className="activityItem" key={item.id}>
              <b>{item.action || item.event}</b>
              <p>{item.table_name || item.value || "System activity"}</p>
              <small>{item.created_at}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
