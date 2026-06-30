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
        <p>Track important admin actions.</p>
      </div>

      <div className="grid">
        {logs.map((log) => (
          <div className="card" key={log.id}>
            <h3>{log.action}</h3>
            <p>Table: {log.table_name}</p>
            <p>Record: {log.record_id}</p>
            <p>{log.created_at}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
