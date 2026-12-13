import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const INQUIRIES_FILE = path.join(process.cwd(), "public", "inquiries.json");

export async function POST(req: NextRequest) {
  try {
    const { name, email, company, details } = await req.json();

    if (!name || !email || !details) {
      return NextResponse.json({ error: "Name, email, and details are required." }, { status: 400 });
    }

    // Read existing inquiries
    let inquiries = [];
    try {
      const raw = await fs.readFile(INQUIRIES_FILE, "utf-8");
      inquiries = JSON.parse(raw);
    } catch {
      // File doesn't exist or is empty
    }

    // Append new inquiry
    const newInquiry = {
      id: Date.now().toString(),
      name,
      email,
      company: company || "N/A",
      details,
      createdAt: new Date().toISOString(),
      status: "new"
    };

    inquiries.unshift(newInquiry); // Add to the top of the list

    await fs.writeFile(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2));

    return NextResponse.json({ success: true, inquiry: newInquiry });
  } catch (error) {
    console.error("Failed to save inquiry:", error);
    return NextResponse.json({ error: "Failed to save inquiry" }, { status: 500 });
  }
}

// GET route to list inquiries securely for the admin panel
export async function GET(req: NextRequest) {
  try {
    const auth = req.headers.get("authorization");
    if (auth !== "Bearer nexora2024") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let inquiries = [];
    try {
      const raw = await fs.readFile(INQUIRIES_FILE, "utf-8");
      inquiries = JSON.parse(raw);
    } catch {}

    return NextResponse.json({ success: true, inquiries });
  } catch (error) {
    console.error("Failed to fetch inquiries:", error);
    return NextResponse.json({ error: "Failed to fetch inquiries" }, { status: 500 });
  }
}