"use client";

import { useState } from "react";

const links = [
  ["Home", "/"],
  ["Realm Dashboard", "/realm"],
  ["News", "/news"],
  ["Gallery", "/gallery"],
  ["Kingdoms", "/kingdoms"],
  ["Events", "/events"],
  ["Support", "/support"],
  ["Leaderboards", "/leaderboards"],
  ["Admin", "/admin"],
];

export default function SearchPage() {
  const [q, setQ] = useState("");
  const results = links.filter(([name]) => name.toLowerCase().includes(q.toLowerCase()));

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Search</span>
        <h2>Global Search</h2>
        <p>Search Medieval_SMP tools, pages, and systems.</p>
      </div>

      <div className="card">
        <input placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <br />

      <div className="grid">
        {results.map(([name, href]) => (
          <a className="card" href={href} key={href}>
            <h3>{name}</h3>
            <p>{href}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
