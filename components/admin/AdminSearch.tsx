"use client";

import { useState } from "react";

export default function AdminSearch() {
  const [query, setQuery] = useState("");

  const links = [
    ["News CMS", "/admin/news"],
    ["Gallery Manager", "/admin/gallery"],
    ["Events Manager", "/admin/events"],
    ["Kingdom Manager", "/admin/kingdoms"],
    ["Suggestions", "/admin/suggestions"],
    ["Users", "/admin/users"],
    ["Settings", "/admin/settings"],
    ["Analytics", "/admin/analytics"],
    ["Audit Logs", "/admin/audit"],
  ];

  const filtered = links.filter(([name]) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="card">
      <h3>🔍 Admin Search</h3>
      <input
        placeholder="Search admin tools..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {query && (
        <div className="activityList">
          {filtered.map(([name, href]) => (
            <a className="activityItem" href={href} key={href}>
              <b>{name}</b>
              <p>{href}</p>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
