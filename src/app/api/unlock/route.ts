import { TOOL_STATS, TOOLS } from "@/data/tools";
import {
  isValidTrexPostUrl,
  setUnlockCookie,
  shouldUseSecureCookie,
} from "@/lib/unlock";

type UnlockBody = {
  postUrl?: unknown;
  followed?: unknown;
};

export async function POST(request: Request) {
  let body: UnlockBody;

  try {
    body = (await request.json()) as UnlockBody;
  } catch {
    return Response.json(
      { ok: false, error: "Send a JSON body with postUrl and followed." },
      { status: 400 },
    );
  }

  if (body.followed !== true) {
    return Response.json(
      { ok: false, error: "Follow @Trextxxy on X before unlocking." },
      { status: 403 },
    );
  }

  if (typeof body.postUrl !== "string" || !isValidTrexPostUrl(body.postUrl)) {
    return Response.json(
      {
        ok: false,
        error: "Paste a valid @Trextxxy post link from x.com or twitter.com.",
      },
      { status: 400 },
    );
  }

  await setUnlockCookie(shouldUseSecureCookie(request));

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
