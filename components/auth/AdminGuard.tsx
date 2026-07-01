"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

const DEV_BYPASS = false;

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    async function checkUser() {
      if (DEV_BYPASS && window.location.hostname === "localhost") {
        setAllowed(true);
        setLoading(false);
        return;
      }

      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        setAllowed(false);
        setLoading(false);
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      setAllowed(["owner", "admin", "moderator"].includes(profile?.role));

      setLoading(false);
    }

    checkUser();
  }, []);

  if (loading) {
    return (
      <main className="section">
        <div className="sectionTitle">
          <span className="badge">Checking</span>
          <h2>Checking access...</h2>
        </div>
      </main>
    );
  }

  if (!allowed) {
    return (
      <main className="section">
        <div className="sectionTitle">
          <span className="badge">Locked</span>
          <h2>Admin Access Required</h2>
          <p>You need to log in with an authorised staff account.</p>
          <Link href="/login" className="btn discord">Login</Link>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
