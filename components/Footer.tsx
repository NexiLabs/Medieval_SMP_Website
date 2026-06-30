import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <h3>🏰 {site.name}</h3>
      <p>Realm Code: <b>{site.realmCode}</b></p>
      <p>Discord: <b>discord.gg/wpYEz5QAV</b></p>
      <p className="badge">{site.version}</p>
      <p>Website Designed & Developed by <b>Nexi Labs</b></p>
      <p>Made with ❤️ by Nexi</p>
      <p className="small">© 2026 Nexi Labs. All Rights Reserved.</p>
    </footer>
  );
}
