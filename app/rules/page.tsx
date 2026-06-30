import GenericPage from "@/components/GenericPage";
import { rules } from "@/data/content";

export default function RulesPage() {
  return <GenericPage badge="Rules" title="Realm Rules" description="Follow these rules to keep the realm safe and fair." items={rules} />;
}
