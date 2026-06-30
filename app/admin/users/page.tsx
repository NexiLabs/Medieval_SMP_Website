"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function UsersPage() {
  const [profiles, setProfiles] = useState<any[]>([]);

  async function load() {
    const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
    setProfiles(data || []);
  }

  async function updateRole(id: string, role: string) {
    await supabase.from("profiles").update({ role }).eq("id", id);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>User Management</h2>
        <p>Manage registered users and staff roles.</p>
      </div>

      <div className="grid">
        {profiles.map((user) => (
          <div className="card" key={user.id}>
            <h3>{user.username || user.email || "User"}</h3>
            <p>Minecraft: {user.minecraft_username || "Not set"}</p>
            <p>Role: <b>{user.role}</b></p>

            <button className="btn" onClick={() => updateRole(user.id, "member")}>Member</button>
            <button className="btn" onClick={() => updateRole(user.id, "moderator")}>Moderator</button>
            <button className="btn" onClick={() => updateRole(user.id, "admin")}>Admin</button>
            <button className="btn" onClick={() => updateRole(user.id, "owner")}>Owner</button>
          </div>
        ))}
      </div>
    </main>
  );
}
