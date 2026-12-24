import { TOOL_STATS } from "@/data/tools";
import type { PreviewPayload, PreviewTeaser } from "@/lib/types";

const TEASERS: PreviewTeaser[] = [
  { id: 1, kind: "Local model", group: "New from Hugging Face", badges: ["New", "Image"], tone: "emerald" },
  { id: 2, kind: "Local model", group: "Image models", badges: ["Image", "Free"], tone: "cyan" },
  { id: 3, kind: "Local model", group: "Image models", badges: ["Image"], tone: "violet" },
  { id: 4, kind: "Local model", group: "Video models", badges: ["Video", "Free"], tone: "emerald" },
  { id: 5, kind: "Local model", group: "Video models", badges: ["Video"], tone: "cyan" },
  { id: 6, kind: "Model hub", group: "Model hubs & web generators", badges: ["Image + video"], tone: "violet" },
  { id: 7, kind: "Web generator", group: "Model hubs & web generators", badges: ["Image"], tone: "emerald" },
  { id: 8, kind: "Web generator", group: "Model hubs & web generators", badges: ["Video"], tone: "cyan" },
  { id: 9, kind: "Web generator", group: "Model hubs & web generators", badges: ["Freemium"], tone: "violet" },
  { id: 10, kind: "Local UI", group: "Local apps & UIs", badges: ["Image + video", "Free"], tone: "emerald" },
  { id: 11, kind: "Local UI", group: "Local apps & UIs", badges: ["Image"], tone: "cyan" },
  { id: 12, kind: "Uncensored LLM", group: "Uncensored LLM", badges: ["Text", "Free"], tone: "violet" },
];

export async function GET() {
  const payload: PreviewPayload = {
    stats: {
      tools: TOOL_STATS.tools,
      local: TOOL_STATS.local,
      video: TOOL_STATS.video,
      free: TOOL_STATS.free,
    },
    teasers: TEASERS,
  };

  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=60",
    },
  });
}
