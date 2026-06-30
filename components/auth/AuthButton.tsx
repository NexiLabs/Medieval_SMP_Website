"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AuthButton() {
  const [email, setEmail] = useState<string | null>(null);

  async function getUser() {
    const { data } = await supabase.auth.getUser();
    setEmail(data.user?.email ?? null);
  }

  async function signIn() {
    await supabase.auth.signInWithOAuth({
      provider: "discord",
      options: {
        redirectTo: `${window.location.origin}/admin`
      }
    });
  }

  async function signOut() {
    await supabase.auth.signOut();
    setEmail(null);
  }

  useEffect(() => {
    getUser();
  }, []);

  if (email) {
    return <button className="btn" onClick={signOut}>Sign out</button>;
  }

  return <button className="btn discord" onClick={signIn}>Login with Discord</button>;
}
