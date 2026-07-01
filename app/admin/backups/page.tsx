"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function BackupsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);

  async function load() {
    const { data } = await supabase
      .from("backup_snapshots")
      .select("*")
      .order("created_at", { ascending: false });

    setItems(data || []);
  }

  async function createBackup() {
    setBusy(true);

    const tables = ["news", "kingdoms", "gallery", "events", "suggestions", "support_tickets"];
    const snapshot: Record<string, any> = {};

    for (const table of tables) {
      const { data } = await supabase.from(table).select("*");
      snapshot[table] = data || [];
    }

    await supabase.from("backup_snapshots").insert({
      name: `Backup ${new Date().toLocaleString()}`,
      data: snapshot,
    });

    await supabase.from("notifications").insert({
      title: "Backup Created",
      message: "A new backup snapshot was created.",
      type: "backup",
      read: false,
    });

    setBusy(false);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Backups</h2>
        <p>Create database snapshots of key Medieval_SMP content.</p>
      </div>

      <button className="btn" onClick={createBackup} disabled={busy}>
        {busy ? "Creating..." : "Create Backup"}
      </button>

      <br />
      <br />

      <div className="grid">
        {items.length === 0 ? (
          <div className="card center">
            <h3>No backups yet</h3>
            <p>Create your first backup snapshot.</p>
          </div>
        ) : (
          items.map((item) => (
            <div className="card" key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.created_at}</p>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
