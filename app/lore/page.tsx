import GenericPage from "@/components/GenericPage";

const lore: [string, string][] = [
  ["📖 A New Realm", "The history of Medieval_SMP will be written by its players."],
  ["👑 Kingdoms Rise", "Players can create towns, kingdoms, alliances and stories."],
  ["⚔ Legends Begin", "Every build, event and community moment can become part of the lore."],
];

export default function LorePage() {
  return <GenericPage badge="Lore" title="Realm Lore" description="The story of Medieval_SMP begins here." items={lore} />;
}
