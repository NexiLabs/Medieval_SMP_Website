"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { friendlyError } from "@/lib/safeQuery";

export default function MediaPage() {
  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General");
  const [file, setFile] = useState<File | null>(null);

  async function load() {
    const { data, error } = await supabase
      .from("media_library")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) setError(friendlyError(error));
    else setItems(data || []);
  }

  async function upload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;

    const path = `${Date.now()}-${file.name}`;
    const uploaded = await supabase.storage.from("gallery").upload(path, file);

    if (uploaded.error) {
      alert(uploaded.error.message);
      return;
    }

    const { data } = supabase.storage.from("gallery").getPublicUrl(path);

    const inserted = await supabase.from("media_library").insert({
      title,
      category,
      file_url: data.publicUrl,
      file_type: file.type,
      bucket: "gallery",
    });

    if (inserted.error) {
      alert(friendlyError(inserted.error));
      return;
    }

    setTitle("");
    setCategory("General");
    setFile(null);
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Media Library</h2>
        <p>Upload and manage reusable website images.</p>
      </div>

      {error && <div className="card"><p>⚠️ {error}</p></div>}

      <form className="card" onSubmit={upload}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Media title" required />
        <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" />
        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
        <button className="btn">Upload</button>
      </form>

      <br />

      <div className="grid">
        {items.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.category}</p>
            {item.file_url && <img src={item.file_url} className="adminImage" alt={item.title} />}
          </div>
        ))}
      </div>
    </main>
  );
}
