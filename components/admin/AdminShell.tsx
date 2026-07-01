import Link from "next/link";

const groups = [
  {
    title: "📊 Overview",
    links: [["Dashboard", "/admin"]],
  },
  {
    title: "📰 Content",
    links: [
      ["News", "/admin/news"],
      ["Gallery", "/admin/gallery"],
      ["Events", "/admin/events"],
    ],
  },
  {
    title: "👥 Community",
    links: [
      ["Users", "/admin/users"],
      ["Kingdoms", "/admin/kingdoms"],
      ["Suggestions", "/admin/suggestions"],
    ],
  },
  {
    title: "⚙ Admin",
    links: [
      ["Analytics", "/admin/analytics"],
      ["Notifications", "/admin/notifications"],
      ["Backups", "/admin/backups"],
      ["Settings", "/admin/settings"],
      ["Audit Logs", "/admin/audit"],
    ],
  },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="adminLayout">
      <aside className="adminSidebar">
        <h3>⚔ Admin Panel</h3>

        {groups.map((group) => (
          <div className="adminNavGroup" key={group.title}>
            <p>{group.title}</p>
            {group.links.map(([name, href]) => (
              <Link key={href} href={href}>
                {name}
              </Link>
            ))}
          </div>
        ))}
      </aside>

      <section className="adminContent">{children}</section>
    </main>
  );
}
