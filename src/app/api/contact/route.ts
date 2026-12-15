import { NextResponse } from "next/server";
import { profile } from "@/data/portfolio";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const topic = typeof body.topic === "string" ? body.topic.trim() : "Project";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5) {
      return NextResponse.json(
        { ok: false, error: "Please write a brief message (at least 5 characters)." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [profile.email],
          reply_to: email,
          subject: `[${topic}] Message from ${name}`,
          text: `${message}\n\nFrom: ${name} (${email})\nTopic: ${topic}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { ok: false, error: "Email service error. Try WhatsApp or direct email." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveredVia: "email",
        id: `MSG-${Date.now().toString(36).toUpperCase()}`,
      });
    }

    return NextResponse.json({
      ok: true,
      deliveredVia: "api",
      id: `MSG-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
