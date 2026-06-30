import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { username, suggestion } = await req.json();

    if (!username || !suggestion) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const webhook = process.env.DISCORD_WEBHOOK_URL;

    if (!webhook) {
      return NextResponse.json({ error: "Webhook missing" }, { status: 500 });
    }

    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "Medieval_SMP Website",
        embeds: [
          {
            title: "💡 New Website Suggestion",
            color: 13145151,
            fields: [
              { name: "Minecraft Username", value: username },
              { name: "Suggestion", value: suggestion }
            ],
            footer: {
              text: "Medieval_SMP • Powered by Nexi Labs"
            },
            timestamp: new Date().toISOString()
          }
        ]
      })
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Discord failed" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
