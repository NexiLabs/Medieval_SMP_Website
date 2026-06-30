import GenericPage from "@/components/GenericPage";

const faq: [string, string][] = [
  ["Is Medieval_SMP PvE?", "Yes. Medieval_SMP is focused on PvE survival, building, trading, and community."],
  ["Can I PvP?", "Random PvP is not allowed."],
  ["Can I invite friends?", "Yes, but they must follow the rules."],
  ["Can I make a kingdom?", "Yes. Kingdoms, towns, villages, and alliances are encouraged."],
  ["Where are updates posted?", "Updates are posted through Discord and the website news page."],
  ["How do I report problems?", "Use Discord or the contact page."]
];

export default function FAQPage() {
  return (
    <GenericPage
      badge="FAQ"
      title="Frequently Asked Questions"
      description="Answers to common Medieval_SMP questions."
      items={faq}
    />
  );
}
