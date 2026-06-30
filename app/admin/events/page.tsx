"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminEventsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventDate, setEventDate] = useState("");

  async function load() {
    const { data } = await supabase.from("events").select("*").order("event_date", { ascending: true });
    setItems(data || []);
  }

  function startEdit(item: any) {
    setEditingId(item.id);
    setTitle(item.title || "");
    setDescription(item.description || "");
    setEventDate(item.event_date ? item.event_date.slice(0, 16) : "");
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();

    if (editingId) {
      await supabase.from("events").update({ title, description, event_date: eventDate }).eq("id", editingId);
    } else {
      await supabase.from("events").insert({ title, description, event_date: eventDate });
    }

    setEditingId(null);
    setTitle("");
    setDescription("");
    setEventDate("");
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this event?")) return;
    await supabase.from("events").delete().eq("id", id);
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Events Manager</h2>
        <p>Create, edit and delete realm events.</p>
      </div>

      <form className="card" onSubmit={save}>
        <h3>{editingId ? "Edit Event" : "Create Event"}</h3>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Event title" required />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Event description" required />
        <input type="datetime-local" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required />
        <button className="btn">{editingId ? "Save Changes" : "Create"}</button>
        {editingId && <button type="button" className="btn secondary" onClick={() => { setEditingId(null); setTitle(""); setDescription(""); setEventDate(""); }}>Cancel</button>}
      </form>

      <br />

      <div className="grid">
        {items.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p><b>{item.event_date}</b></p>
            <button className="btn" onClick={() => startEdit(item)}>Edit</button>
            <button className="btn danger" onClick={() => remove(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </main>
  );
}
