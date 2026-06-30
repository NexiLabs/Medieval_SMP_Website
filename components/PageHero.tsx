export default function PageHero({ title, text }: { title: string; text: string }) {
  return (
    <header className="pageHero">
      <div>
        <span className="badge">Medieval_SMP Portal</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </header>
  );
}
