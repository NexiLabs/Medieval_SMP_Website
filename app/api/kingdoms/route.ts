import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    route: "kingdoms",
    status: "ready",
    message: "API route prepared for future backend expansion."
  });
}
