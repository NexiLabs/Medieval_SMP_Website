"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { friendlyError } from "@/lib/safeQuery";

export default function SupportPage() {
  const [status, setStatus] = useState("");

  async function submit(e: any) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const { error } = await supabase.from("support_tickets").insert({
      name: form.get("name"),
      contact: form.get("contact"),
      subject: form.get("subject"),
      message: form.get("message"),
      status: "Open",
    });

    if (error) {
      setStatus("❌ " + friendlyError(error));
      return;
    }

    setStatus("✅ Ticket submitted.");
    e.currentTarget.reset();
  }

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Support</span>
        <h2>Support Tickets</h2>
        <p>Send a ticket to Medieval_SMP staff.</p>
      </div>

      <form className="card" onSubmit={submit}>
        <input name="name" placeholder="Your name" required />
        <input name="contact" placeholder="Discord or email" required />
        <input name="subject" placeholder="Subject" required />
        <textarea name="message" placeholder="Explain the issue..." required />
        <button className="btn">Submit Ticket</button>
        {status && <p>{status}</p>}
      </form>
    </main>
  );
}
