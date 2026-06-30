"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RealtimeNotifications() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const channel = supabase
      .channel("admin-notifications")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "support_tickets" }, () => setCount((c) => c + 1))
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "suggestions" }, () => setCount((c) => c + 1))
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return <span className="badge">🔔 {count} New</span>;
}
