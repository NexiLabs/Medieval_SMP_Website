import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    route: "settings",
    status: "ready",
    message: "API route prepared for future backend expansion."
  });
}
