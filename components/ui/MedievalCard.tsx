export default function MedievalCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card medievalCard">
      <h3>{title}</h3>
      {children}
    </div>
  );
}
