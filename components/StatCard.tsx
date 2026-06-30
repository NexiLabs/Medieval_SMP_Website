export default function StatCard({ title, value, text }: { title: string; value: string; text: string }) {
  return (
    <div className="card center">
      <h3>{title}</h3>
      <h2 className="statValue">{value}</h2>
      <p>{text}</p>
    </div>
  );
}
