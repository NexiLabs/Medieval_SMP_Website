export default function PageHeader({ badge, title, text }: { badge: string; title: string; text: string }) {
  return (
    <div className="sectionTitle">
      <span className="badge">{badge}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
