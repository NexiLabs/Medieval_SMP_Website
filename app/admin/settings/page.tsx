"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SettingsPage() {
  const [settings, setSettings] = useState<any[]>([]);

  async function load() {
    const { data } = await supabase.from("site_settings").select("*").order("key");
    setSettings(data || []);
  }

  async function updateSetting(id: string, value: string) {
    await supabase.from("site_settings").update({ value }).eq("id", id);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Admin</span>
        <h2>Site Settings</h2>
        <p>Edit global Medieval_SMP website settings.</p>
      </div>

      <div className="grid">
        {settings.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.key}</h3>
            <input
              defaultValue={item.value}
              onBlur={(e) => updateSetting(item.id, e.target.value)}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
