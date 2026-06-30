"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Join", "/join"],
  ["Rules", "/rules"],
  ["Kingdoms", "/kingdoms"],
  ["Gallery", "/gallery"],
  ["Events", "/events"],
  ["Guides", "/guides"],
  ["Lore", "/lore"],
  ["Staff", "/staff"],
  ["News", "/news"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <Link href="/" className="logo">🏰 {site.name}</Link>

      <button className="menuBtn" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>

      <div className={open ? "navLinks open" : "navLinks"}>
        {links.map(([name, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>
            {name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
