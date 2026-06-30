import GenericPage from "@/components/GenericPage";

const terms: [string, string][] = [
  ["Community Use", "This website is made for Medieval_SMP players, staff, and visitors."],
  ["Respectful Behaviour", "Do not abuse forms, spam suggestions, harass others, or misuse website features."],
  ["Nexi Labs Ownership", "This website is proprietary software owned by Nexi Labs."],
  ["Minecraft Disclaimer", "This website is not affiliated with Mojang Studios or Microsoft."]
];

export default function TermsPage() {
  return (
    <GenericPage
      badge="Terms"
      title="Terms of Use"
      description="Rules for using the Medieval_SMP website."
      items={terms}
    />
  );
}
