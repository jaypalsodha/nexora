import { NextRequest, NextResponse } from "next/server";
import { saveContentServer, getContentServer } from "../../../../lib/content-server";

const ADMIN_PASSWORD = "nexora2024";

export async function POST(req: NextRequest) {
  try {
    const auth = req.headers.get("authorization");
    if (auth !== `Bearer ${ADMIN_PASSWORD}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const updates = await req.json();
    const content = await saveContentServer(updates);
    return NextResponse.json({ success: true, content });
  } catch (error) {
    console.error("Failed to save content:", error);
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const content = await getContentServer();
    return NextResponse.json({ success: true, content });
  } catch (error) {
    console.error("Failed to fetch content:", error);
    return NextResponse.json({ error: "Failed to fetch content" }, { status: 500 });
  }
}