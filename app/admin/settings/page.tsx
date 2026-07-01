"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SettingsPage() {
  const [settings, setSettings] = useState<any[]>([]);
  const [tab, setTab] = useState("General");

  async function load() {
    const { data } = await supabase.from("site_settings").select("*").order("key");
    setSettings(data || []);
  }

  async function updateSetting(id: string, value: string) {
    await supabase.from("site_settings").update({ value }).eq("id", id);
    load();
  }

  useEffect(() => { load(); }, []);

  const tabs = ["General", "Realm", "Discord", "Appearance", "Moderation", "Database"];

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Settings</h2>
        <p>Manage global website settings.</p>
      </div>

      <div className="adminActions">
        {tabs.map((item) => (
          <button key={item} className="btn secondary" onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>

      <br />

      <div className="card">
        <h3>{tab} Settings</h3>
        <p>Database-backed settings appear below when Supabase is ready.</p>
      </div>

      <br />

      <div className="grid">
        {settings.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.key}</h3>
            <input defaultValue={item.value} onBlur={(e) => updateSetting(item.id, e.target.value)} />
          </div>
        ))}
      </div>
    </main>
  );
}
