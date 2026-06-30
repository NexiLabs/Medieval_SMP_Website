"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminSuggestionsPage() {
  const [suggestions, setSuggestions] = useState<any[]>([]);

  async function loadSuggestions() {
    const { data } = await supabase.from("suggestions").select("*").order("created_at", { ascending: false });
    setSuggestions(data || []);
  }

  async function updateStatus(id: string, status: string) {
    await supabase.from("suggestions").update({ status }).eq("id", id);
    loadSuggestions();
  }

  useEffect(() => {
    loadSuggestions();
  }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Suggestions</h2>
        <p>Review and update player suggestions.</p>
      </div>

      <div className="grid">
        {suggestions.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.username}</h3>
            <p>{item.suggestion}</p>
            <p>Status: <b>{item.status}</b></p>
            <button className="btn" onClick={() => updateStatus(item.id, "Planned")}>Planned</button>
            <button className="btn" onClick={() => updateStatus(item.id, "Completed")}>Completed</button>
            <button className="btn" onClick={() => updateStatus(item.id, "Declined")}>Declined</button>
          </div>
        ))}
      </div>
    </main>
  );
}
