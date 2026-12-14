import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      clientName,
      organization,
      phone,
      email,
      discipline,
      location,
      details,
    } = body;

    if (!clientName || !phone || !email || !discipline) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const payload = {
      timestamp: new Date().toISOString(),
      clientName: String(clientName).trim(),
      organization: String(organization || "").trim(),
      phone: String(phone).trim(),
      email: String(email).trim(),
      discipline: String(discipline).trim(),
      location: String(location || "").trim(),
      details: String(details || "").trim(),
    };

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Google Sheets webhook responded with ${response.status}`);
      }

      return NextResponse.json({
        success: true,
        mode: "google-sheets",
        message: "Inquiry saved to Google Sheets successfully.",
      });
    }

    // Fallback when GOOGLE_SHEETS_WEBHOOK_URL is not configured yet
    console.log("[Inquiry Submission - Local Preview]", payload);
    return NextResponse.json({
      success: true,
      mode: "local-preview",
      message:
        "Inquiry received! Configure GOOGLE_SHEETS_WEBHOOK_URL in .env.local to sync directly to Google Sheets.",
    });
  } catch (error) {
    console.error("Inquiry API error:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry. Please try again." },
      { status: 500 }
    );
  }
}
