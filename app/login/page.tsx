"use client";

import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  async function login() {
    await supabase.auth.signInWithOAuth({
      provider: "discord",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  }

  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Login</span>
        <h2>Staff Login</h2>
        <p>Sign in with Discord to access Medieval_SMP staff tools.</p>
      </div>

      <div className="card center">
        <h3>Discord Authentication</h3>
        <p>Only authorised staff should use admin features.</p>
        <button className="btn discord" onClick={login}>
          Login with Discord
        </button>
      </div>
    </main>
  );
}
