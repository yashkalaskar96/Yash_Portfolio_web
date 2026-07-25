import { promises as fs } from "fs";
import path from "path";
import { cache } from "react";

import type { PortfolioContent } from "@/types/content";

const CONTENT_PATH = path.join(process.cwd(), "content", "portfolio.json");

export const getContent = cache(async (): Promise<PortfolioContent> => {
  const raw = await fs.readFile(CONTENT_PATH, "utf8");
  return JSON.parse(raw) as PortfolioContent;
});

export async function saveContent(content: PortfolioContent) {
  const payload = `${JSON.stringify(content, null, 2)}\n`;
  await fs.writeFile(CONTENT_PATH, payload, "utf8");
}

