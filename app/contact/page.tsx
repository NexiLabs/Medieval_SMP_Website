import { site } from "@/lib/site";
import SuggestionForm from "@/components/SuggestionForm";

export default function ContactPage() {
  return (
    <main className="section">
      <div className="sectionTitle">
        <span className="badge">Contact</span>
        <h2>Contact & Suggestions</h2>
        <p>Send feedback, report issues, suggest ideas, or join the Discord community.</p>
      </div>

      <div className="grid">
        <div className="card">
          <h3>💬 Discord Community</h3>
          <p>Join the Medieval_SMP Discord for announcements, support, events, screenshots, and community chat.</p>
          <a className="btn discord" href={site.discord}>Join Discord</a>
        </div>

        <SuggestionForm />
      </div>
    </main>
  );
}
