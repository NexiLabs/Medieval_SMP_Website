import GenericPage from "@/components/GenericPage";

const items: [string, string][] = [
  ["🏰 Realm Identity", "Medieval_SMP is a peaceful Minecraft Bedrock PvE realm focused on survival, building, trading and community."],
  ["🌿 PvE Focus", "Players can explore, fight mobs, build safely and enjoy survival without random PvP."],
  ["💬 Community", "Discord is used for announcements, updates, support, screenshots and suggestions."],
];

export default function AboutPage() {
  return <GenericPage badge="About" title="About Medieval_SMP" description="Learn what Medieval_SMP is about." items={items} />;
}
