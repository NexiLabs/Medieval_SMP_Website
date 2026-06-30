"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { supabase } from "@/lib/supabase";

export default function AdminNewsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function load() {
    const { data } = await supabase.from("news").select("*").order("created_at", { ascending: false });
    setItems(data || []);
  }

  function edit(item: any) {
    setEditingId(item.id);
    setTitle(item.title || "");
    setContent(item.content || "");
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();

    if (editingId) {
      await supabase.from("news").update({ title, content }).eq("id", editingId);
    } else {
      await supabase.from("news").insert({ title, content, published: true });
    }

    setEditingId(null);
    setTitle("");
    setContent("");
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this news post?")) return;
    await supabase.from("news").delete().eq("id", id);
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Markdown News CMS</h2>
        <p>Write news using Markdown with live preview.</p>
      </div>

      <form className="card" onSubmit={save}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Markdown content..." required />
        <button className="btn">{editingId ? "Save Changes" : "Publish"}</button>
      </form>

      <br />

      <div className="card">
        <h3>Preview</h3>
        <ReactMarkdown>{content || "Nothing to preview yet."}</ReactMarkdown>
      </div>

      <br />

      <div className="grid">
        {items.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>
            <ReactMarkdown>{item.content || ""}</ReactMarkdown>
            <button className="btn" onClick={() => edit(item)}>Edit</button>
            <button className="btn danger" onClick={() => remove(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </main>
  );
}
