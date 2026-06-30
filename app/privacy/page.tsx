import GenericPage from "@/components/GenericPage";

const privacy: [string, string][] = [
  ["Submitted Information", "The site may collect Minecraft usernames and suggestions that users voluntarily submit."],
  ["Discord Webhook", "Suggestions may be sent to a Medieval_SMP Discord channel for staff review."],
  ["No Accounts Yet", "The current beta does not store passwords, accounts, or player profiles."],
  ["Future Updates", "If accounts, uploads, or dashboards are added, this policy should be updated."]
];

export default function PrivacyPage() {
  return (
    <GenericPage
      badge="Privacy"
      title="Privacy Policy"
      description="How the Medieval_SMP website handles information."
      items={privacy}
    />
  );
}
