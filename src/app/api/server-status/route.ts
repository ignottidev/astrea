import { NextResponse } from "next/server";
import { getDiscordPresence } from "@/lib/discord-presence";
import { getServerStatus } from "@/lib/server-status";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const presence = await getDiscordPresence();

  return NextResponse.json(
    {
      ...getServerStatus(),
      memberCount: presence?.members ?? null,
      onlineCount: presence?.online ?? null
    },
    {
      headers: {
        "cache-control": "no-store"
      }
    }
  );
}
