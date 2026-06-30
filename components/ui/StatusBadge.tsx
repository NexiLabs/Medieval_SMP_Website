export default function StatusBadge({ status }: { status: "online" | "maintenance" | "offline" }) {
  const label = {
    online: "🟢 Online",
    maintenance: "🟡 Maintenance",
    offline: "🔴 Offline",
  }[status];

  return <span className={`statusBadge ${status}`}>{label}</span>;
}
