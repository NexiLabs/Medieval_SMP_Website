"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminGalleryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Builds");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  async function loadGallery() {
    const { data } = await supabase
      .from("gallery")
      .select("*")
      .order("created_at", { ascending: false });

    setItems(data || []);
  }

  function chooseFile(selected: File | null) {
    setFile(selected);
    if (selected) setPreview(URL.createObjectURL(selected));
  }

  async function uploadImage(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;

    const path = `${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("gallery")
      .upload(path, file);

    if (uploadError) {
      alert(uploadError.message);
      return;
    }

    const { data } = supabase.storage.from("gallery").getPublicUrl(path);

    await supabase.from("gallery").insert({
      title,
      image: data.publicUrl,
      description,
      category
    });

    setTitle("");
    setDescription("");
    setCategory("Builds");
    setFile(null);
    setPreview("");
    loadGallery();
  }

  async function deleteItem(id: string) {
    if (!confirm("Delete this gallery item?")) return;
    await supabase.from("gallery").delete().eq("id", id);
    loadGallery();
  }

  useEffect(() => {
    loadGallery();
  }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Gallery Manager</h2>
        <p>Upload screenshots with titles, descriptions, and categories.</p>
      </div>

      <form className="card" onSubmit={uploadImage}>
        <h3>Upload Screenshot</h3>

        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Image title" required />

        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Image description" />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Builds</option>
          <option>Events</option>
          <option>Kingdoms</option>
          <option>Spawn</option>
          <option>Community</option>
        </select>

        <input type="file" accept="image/*" onChange={(e) => chooseFile(e.target.files?.[0] || null)} required />

        {preview && <img src={preview} alt="Preview" className="adminImage" />}

        <button className="btn">Upload</button>
      </form>

      <br />

      <div className="grid">
        {items.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>
            <p><b>{item.category || "Uncategorised"}</b></p>
            {item.image && <img src={item.image} alt={item.title} className="adminImage" />}
            <p>{item.description}</p>
            <button className="btn danger" onClick={() => deleteItem(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </main>
  );
}
