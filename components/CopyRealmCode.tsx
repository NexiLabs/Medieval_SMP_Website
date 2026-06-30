"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function CopyRealmCode() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(site.realmCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="card center">
      <h3>Realm Code</h3>
      <p className="realmCode">{site.realmCode}</p>
      <button className="btn" onClick={copy}>
        {copied ? "Copied!" : "Copy Realm Code"}
      </button>
    </div>
  );
}
