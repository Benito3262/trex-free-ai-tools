import { TOOL_STATS, TOOLS } from "@/data/tools";
import { hasUnlockCookie } from "@/lib/unlock";

export async function GET() {
  const unlocked = await hasUnlockCookie();

  if (!unlocked) {
    return Response.json(
      { ok: false, error: "Directory is locked." },
      {
        status: 401,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }

  return Response.json(
    {
      ok: true,
      tools: TOOLS,
      stats: {
        tools: TOOL_STATS.tools,
        local: TOOL_STATS.local,
        video: TOOL_STATS.video,
        free: TOOL_STATS.free,
      },
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
