import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { isAdminAuthenticated } from "@/lib/content/auth";
import { portfolioContentSchema } from "@/lib/content/schema";
import { getContent, saveContent } from "@/lib/content/store";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const content = await getContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = portfolioContentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  try {
    await saveContent(parsed.data);
  } catch {
    return NextResponse.json(
      {
        error:
          "Failed to write content file. On serverless hosts like Vercel, use a database-backed store.",
      },
      { status: 500 },
    );
  }

  revalidatePath("/", "layout");
  revalidatePath("/projects");
  revalidatePath("/experience");
  revalidatePath("/resume");
  revalidatePath("/contact");

  return NextResponse.json({ ok: true });
}
