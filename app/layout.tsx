import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  title: "Medieval_SMP | Bedrock PvE Realm",
  description: "Official Medieval_SMP Minecraft Bedrock PvE Realm website by Nexi Labs.",
  manifest: "/manifest.json",
  themeColor: "#c89b3c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
