import StatCard from "@/components/StatCard";

export default function Dashboard() {
  return (
    <section className="section">
      <div className="sectionTitle">
        <span className="badge">Dashboard</span>
        <h2>Realm Overview</h2>
        <p>Live-style status cards for the Medieval_SMP community.</p>
      </div>

      <div className="grid">
        <StatCard title="Realm Status" value="Online" text="Bedrock PvE Realm" />
        <StatCard title="Website" value="V7 Beta" text="Powered by Nexi Labs" />
        <StatCard title="Discord" value="Active" text="Community hub online" />
        <StatCard title="Realm Code" value="8dxaCz2oeWhqkpE" text="Join through Minecraft Bedrock" />
      </div>
    </section>
  );
}
