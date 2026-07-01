"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AuditPage() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("audit_logs")
        .select("*")
        .order("created_at", { ascending: false });

      setLogs(data || []);
    }

    load();
  }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Audit Logs</h2>
        <p>Track admin actions, logins, edits, and deleted content.</p>
      </div>

      {logs.length === 0 ? (
        <div className="card center">
          <h3>No logs yet</h3>
          <p>Audit logs will appear once the backend table is enabled.</p>
        </div>
      ) : (
        <div className="grid">
          {logs.map((log) => (
            <div className="card" key={log.id}>
              <h3>{log.action}</h3>
              <p>{log.table_name}</p>
              <p>{log.record_id}</p>
              <small>{log.created_at}</small>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
