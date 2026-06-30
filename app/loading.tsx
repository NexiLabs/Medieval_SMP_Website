export default function Loading() {
  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Loading</span>
        <h2>Preparing the Realm...</h2>
        <p>The page is loading.</p>
      </div>

      <div className="grid">
        <div className="card skeleton"><h3>Loading...</h3><p>Please wait.</p></div>
        <div className="card skeleton"><h3>Loading...</h3><p>Please wait.</p></div>
        <div className="card skeleton"><h3>Loading...</h3><p>Please wait.</p></div>
      </div>
    </main>
  );
}
