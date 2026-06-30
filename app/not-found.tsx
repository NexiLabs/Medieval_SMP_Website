import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">404</span>
        <h2>Lost Beyond the Kingdom Walls</h2>
        <p>This page does not exist or has been moved.</p>
        <Link href="/" className="btn">Return Home</Link>
      </div>
    </main>
  );
}
