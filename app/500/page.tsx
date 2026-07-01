import Link from "next/link";

export default function ServerErrorPage() {
  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">500</span>
        <h2>Server Error</h2>
        <p>Something went wrong inside the kingdom servers.</p>
        <Link href="/" className="btn">Return Home</Link>
      </div>
    </main>
  );
}
