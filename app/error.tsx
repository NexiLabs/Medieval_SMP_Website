"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Error</span>
        <h2>Something went wrong</h2>
        <p>The realm page failed to load.</p>
        <button className="btn" onClick={reset}>Try Again</button>
      </div>
    </main>
  );
}
