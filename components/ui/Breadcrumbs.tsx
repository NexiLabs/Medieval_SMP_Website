import Link from "next/link";

export default function Breadcrumbs({ items }: { items: [string, string][] }) {
  return (
    <div className="breadcrumbs">
      {items.map(([name, href], index) => (
        <span key={href}>
          <Link href={href}>{name}</Link>
          {index < items.length - 1 && " / "}
        </span>
      ))}
    </div>
  );
}
