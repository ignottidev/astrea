import { NextResponse } from "next/server";
import { discordInvite } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function closedBetaResponse() {
  return NextResponse.json({
    ok: false,
    status: 410,
    message:
      "O acesso ao beta do Astrea é organizado exclusivamente pelo Discord oficial.",
    discordInvite
  }, {
    status: 410,
    headers: {
      "cache-control": "no-store"
    }
  });
}

export function GET() {
  return closedBetaResponse();
}

export async function POST(request: Request) {
  await request.body?.cancel();

  return closedBetaResponse();
}
