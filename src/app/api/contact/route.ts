import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: "SMTP credentials are not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass.replace(/\s+/g, ""),
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Inquiry" <${smtpUser}>`,
      to: smtpUser,
      replyTo: email,
      subject: `New Portfolio Inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #181816;">
          <h2 style="margin-bottom: 12px;">New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${name.replace(/</g, "&lt;")}</p>
          <p><strong>Email:</strong> ${email.replace(/</g, "&lt;")}</p>
          <p><strong>Message:</strong></p>
          <div style="padding: 12px; background: #F4F1EA; border-radius: 8px; white-space: pre-wrap;">${message.replace(/</g, "&lt;")}</div>
        </div>
      `,
    });

    // Trigger n8n automation webhook (non-blocking if N8N_WEBHOOK_URL is configured)
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
    if (n8nWebhookUrl) {
      try {
        await fetch(n8nWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            message,
            submittedAt: new Date().toISOString(),
            source: "prasanth-portfolio",
          }),
          signal: AbortSignal.timeout(5000),
        });
      } catch (webhookErr) {
        console.error("n8n webhook error:", webhookErr);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("SMTP send error:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
