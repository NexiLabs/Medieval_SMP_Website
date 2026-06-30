"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { friendlyError } from "@/lib/safeQuery";

export default function TicketsAdminPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [error, setError] = useState("");

  async function load() {
    const { data, error } = await supabase
      .from("support_tickets")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) setError(friendlyError(error));
    else setTickets(data || []);
  }

  async function update(id: string, status: string) {
    await supabase.from("support_tickets").update({ status }).eq("id", id);
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Support Tickets</h2>
        <p>Review support requests from players.</p>
      </div>

      {error && <div className="card"><p>⚠️ {error}</p></div>}

      <div className="grid">
        {tickets.map((ticket) => (
          <div className="card" key={ticket.id}>
            <h3>{ticket.subject}</h3>
            <p>{ticket.message}</p>
            <p>Contact: {ticket.contact}</p>
            <p>Status: <b>{ticket.status}</b></p>
            <button className="btn" onClick={() => update(ticket.id, "In Progress")}>In Progress</button>
            <button className="btn" onClick={() => update(ticket.id, "Closed")}>Close</button>
          </div>
        ))}
      </div>
    </main>
  );
}
