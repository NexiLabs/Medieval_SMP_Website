import Link from "next/link";
import { site } from "@/lib/site";
import Dashboard from "@/components/Dashboard";
import Card from "@/components/Card";
import { news, events, kingdoms, gallery } from "@/data/content";

export default function Home() {
  return (
    <>
      <header className="hero premiumHero">
        <div className="heroInner">
          <span className="badge">🏰 Medieval_SMP Portal</span>

          <h1>{site.name}</h1>

          <p>
            A cinematic Minecraft Bedrock PvE realm built for kingdoms, survival,
            trading, lore, events, creativity, and community.
          </p>

          <div>
            <span className="badge">🟢 Realm Online</span>
            <span className="badge">🌿 PvE Survival</span>
            <span className="badge">🎮 Bedrock Edition</span>
            <span className="badge">⚔ V8 Beta</span>
          </div>

          <div className="buttons">
            <Link className="btn" href="/join">Play Now</Link>
            <a className="btn secondary" href={site.discord}>Join Discord</a>
          </div>
        </div>
      </header>

      <Dashboard />

      <section className="section">
        <div className="sectionTitle">
          <span className="badge">Featured</span>
          <h2>Why Join Medieval_SMP?</h2>
          <p>A calm, creative, community-focused realm built for long-term players.</p>
        </div>

        <div className="grid">
          <Card title="🛡 Safe PvE" text="No random PvP. Build, explore, trade, and survive without chaos." />
          <Card title="👑 Kingdoms" text="Create towns, alliances, lore, landmarks, and community history." />
          <Card title="💬 Discord Hub" text="Stay connected with announcements, events, support, and suggestions." />
          <Card title="📜 Lore Driven" text="Every player can help shape the story of the realm." />
        </div>
      </section>

      <section className="section">
        <div className="sectionTitle">
          <span className="badge">News</span>
          <h2>Latest Updates</h2>
        </div>

        <div className="grid">
          {news.map(([title, text]) => (
            <Card key={title} title={title} text={text} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionTitle">
          <span className="badge">Kingdoms</span>
          <h2>Build Your Legacy</h2>
        </div>

        <div className="grid">
          {kingdoms.map(([title, text]) => (
            <Card key={title} title={title} text={text} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionTitle">
          <span className="badge">Events</span>
          <h2>Upcoming Events</h2>
        </div>

        <div className="grid">
          {events.map(([title, text]) => (
            <Card key={title} title={title} text={text} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="sectionTitle">
          <span className="badge">Gallery</span>
          <h2>Realm Showcase</h2>
        </div>

        <div className="grid">
          {gallery.map(([title, text]) => (
            <Card key={title} title={title} text={text} />
          ))}
        </div>
      </section>
    </>
  );
}
