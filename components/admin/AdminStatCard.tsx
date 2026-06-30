import Link from "next/link";

export default function AdminStatCard({
  icon,
  title,
  value,
  label,
  href,
  action,
}: {
  icon: string;
  title: string;
  value: number | string;
  label: string;
  href: string;
  action: string;
}) {
  return (
    <Link href={href} className="card center adminStatCard">
      <h3>{icon} {title}</h3>
      <h2 className="statValue">{value}</h2>
      <p>{label}</p>
      <span className="miniAction">{action}</span>
    </Link>
  );
}
