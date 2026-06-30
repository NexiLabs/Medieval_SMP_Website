import Link from "next/link";

export default function MedievalButton({
  href,
  children,
  variant = "primary",
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
}) {
  const className = `btn ${variant === "secondary" ? "secondary" : ""} ${variant === "danger" ? "danger" : ""}`;

  if (href) {
    return <Link href={href} className={className}>{children}</Link>;
  }

  return <button className={className}>{children}</button>;
}
