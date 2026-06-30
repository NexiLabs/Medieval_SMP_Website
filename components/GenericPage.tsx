import PageHero from "@/components/PageHero";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";

export default function GenericPage({
  badge,
  title,
  description,
  items,
}: {
  badge: string;
  title: string;
  description: string;
  items: [string, string][];
}) {
  return (
    <>
      <PageHero title={title} text={description} />

      <main className="section">
        <PageHeader badge={badge} title={title} text={description} />

        <div className="grid">
          {items.map(([heading, body]) => (
            <Card key={heading} title={heading} text={body} />
          ))}
        </div>
      </main>
    </>
  );
}
