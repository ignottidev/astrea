import { NextResponse } from "next/server";
import { getServerStatus } from "@/lib/server-status";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(getServerStatus(), {
    headers: {
      "cache-control": "no-store"
    }
  });
}
