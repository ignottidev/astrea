import { NextResponse } from "next/server";
import { discordInvite } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  await request.body?.cancel();

  return NextResponse.json({
    ok: false,
    status: 410,
    message:
      "O acesso ao beta do Astrea e organizado exclusivamente pelo Discord oficial.",
    discordInvite
  }, {
    status: 410
  });
}
