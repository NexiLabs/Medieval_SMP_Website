import { site } from "@/lib/site";
import PageHero from "@/components/PageHero";
import CopyRealmCode from "@/components/CopyRealmCode";

export default function JoinPage() {
  return (
    <>
      <PageHero title="Join Medieval_SMP" text="Use the Bedrock realm code and begin your journey." />

      <main className="section">
        <div className="grid">
          <CopyRealmCode />

          <div className="card">
            <h3>🎮 How to Join</h3>
            <p>Open Minecraft Bedrock → Play → Friends → Join Realm → Enter the code.</p>
            <a className="btn discord" href={site.discord}>Join Discord</a>
          </div>
        </div>
      </main>
    </>
  );
}
