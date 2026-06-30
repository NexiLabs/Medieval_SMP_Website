export default function PageBanner({
  badge,
  title,
  text,
}: {
  badge: string;
  title: string;
  text: string;
}) {
  return (
    <header className="pageHero">
      <div>
        <span className="badge">{badge}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </header>
  );
}
