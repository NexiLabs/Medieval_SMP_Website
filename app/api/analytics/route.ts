import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await supabase.from("analytics").insert({
      event: "page_view",
      value: `${body.page || "/"} | ${body.userAgent || "unknown"}`
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
