import GenericPage from "@/components/GenericPage";
import { staff } from "@/data/content";

export default function StaffPage() {
  return <GenericPage badge="Staff" title="Staff Team" description="The people helping run Medieval_SMP." items={staff} />;
}
