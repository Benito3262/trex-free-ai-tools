export type Tool = {
  n: number;
  name: string;
  url: string;
  domain: string;
  group: string;
  kind: string;
  desc: string;
  badges: string[];
  tags: string[];
};

export type DirectoryStats = {
  tools: number;
  local: number;
  video: number;
  free: number;
};

export type PreviewTeaser = {
  id: number;
  kind: string;
  group: string;
  badges: string[];
  tone: "emerald" | "cyan" | "violet";
};

export type PreviewPayload = {
  stats: DirectoryStats;
  teasers: PreviewTeaser[];
};

export type ToolsPayload = {
  tools: Tool[];
  stats: DirectoryStats;
};

export const FILTERS = [
  "All",
  "Video",
  "Image",
  "Local",
  "Online",
  "Free",
  "LLM",
] as const;

export type FilterChip = (typeof FILTERS)[number];

export const GROUP_ORDER = [
  "New from Hugging Face",
  "Image models",
  "Video models",
  "Model hubs & web generators",
  "Local apps & UIs",
  "Uncensored LLM",
] as const;
