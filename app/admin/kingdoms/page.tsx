"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminKingdomsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  async function load() {
    const { data } = await supabase.from("kingdoms").select("*").order("created_at", { ascending: false });
    setItems(data || []);
  }

  function startEdit(item: any) {
    setEditingId(item.id);
    setName(item.name || "");
    setDescription(item.description || "");
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();

    if (editingId) {
      await supabase.from("kingdoms").update({ name, description }).eq("id", editingId);
    } else {
      await supabase.from("kingdoms").insert({ name, description });
    }

    setEditingId(null);
    setName("");
    setDescription("");
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this kingdom?")) return;
    await supabase.from("kingdoms").delete().eq("id", id);
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Kingdom Manager</h2>
        <p>Create, edit and delete kingdoms.</p>
      </div>

      <form className="card" onSubmit={save}>
        <h3>{editingId ? "Edit Kingdom" : "Create Kingdom"}</h3>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Kingdom name" required />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Kingdom description" required />
        <button className="btn">{editingId ? "Save Changes" : "Create"}</button>
        {editingId && <button type="button" className="btn secondary" onClick={() => { setEditingId(null); setName(""); setDescription(""); }}>Cancel</button>}
      </form>

      <br />

      <div className="grid">
        {items.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <button className="btn" onClick={() => startEdit(item)}>Edit</button>
            <button className="btn danger" onClick={() => remove(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </main>
  );
}
