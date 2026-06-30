import GenericPage from "@/components/GenericPage";
import { guides } from "@/data/content";

export default function GuidesPage() {
  return <GenericPage badge="Guides" title="Player Guides" description="Helpful guides for joining, building, trading and kingdoms." items={guides} />;
}
