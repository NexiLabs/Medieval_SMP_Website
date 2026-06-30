"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SuggestionForm() {
  const [username, setUsername] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submitSuggestion(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setStatus("Sending suggestion...");

    const { error } = await supabase.from("suggestions").insert({
      username,
      suggestion,
      status: "Open"
    });

    if (error) {
      setStatus("❌ Failed: " + error.message);
    } else {
      setStatus("✅ Suggestion submitted!");
      setUsername("");
      setSuggestion("");
    }

    setSending(false);
  }

  return (
    <form onSubmit={submitSuggestion} className="card">
      <h3>💡 Submit a Suggestion</h3>

      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Minecraft username"
        required
      />

      <textarea
        value={suggestion}
        onChange={(e) => setSuggestion(e.target.value)}
        placeholder="Your suggestion..."
        required
      />

      <button className="btn" disabled={sending}>
        {sending ? "Sending..." : "Send Suggestion"}
      </button>

      {status && <p>{status}</p>}
    </form>
  );
}
