import GenericPage from "@/components/GenericPage";

const changes: [string, string][] = [
  ["V1.0", "Initial static website concept."],
  ["V4.1", "Suggestion system planning and Nexi Labs branding."],
  ["V6.0", "Rebuilt as a multi-page Next.js portal."],
  ["V7.0 Beta", "Added reusable components, dashboard cards, pages, and production structure."]
];

export default function ChangelogPage() {
  return (
    <GenericPage
      badge="Changelog"
      title="Website Changelog"
      description="Track the progress of the Medieval_SMP website."
      items={changes}
    />
  );
}
