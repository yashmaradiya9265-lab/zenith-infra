import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export type ContactPayload = {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  property?: string;
  inquiryType?: string;
  message?: string;
};

type LeadRecord = ContactPayload & {
  id: string;
  createdAt: string;
};

async function saveLeadLocally(lead: LeadRecord): Promise<boolean> {
  try {
    const filePath = path.join(process.cwd(), "leads.json");
    let existing: LeadRecord[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      // File does not exist yet
    }
    existing.unshift(lead);
    await fs.writeFile(filePath, JSON.stringify(existing.slice(0, 500), null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("[Zenith Infra] Failed to persist lead:", err);
    return false;
  }
}

async function sendNtfyNotification(lead: LeadRecord): Promise<boolean> {
  const topic = process.env.NTFY_TOPIC?.trim();
  if (!topic) return false;
  const server = (process.env.NTFY_SERVER || "https://ntfy.sh").replace(/\/$/, "");

  const lines = [
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    lead.email ? `Email: ${lead.email}` : null,
    lead.city ? `City: ${lead.city}` : null,
    lead.property ? `Project: ${lead.property}` : null,
    lead.inquiryType ? `Type: ${lead.inquiryType}` : null,
    lead.message ? `Message: ${lead.message}` : null,
    `Ref: ${lead.id}`,
  ].filter(Boolean);

  try {
    const res = await fetch(`${server}/${encodeURIComponent(topic)}`, {
      method: "POST",
      headers: {
        Title: `Zenith Infra Lead: ${lead.name}`,
        Priority: "high",
        Tags: "house,telephone_receiver",
      },
      body: lines.join("\n"),
    });
    return res.ok;
  } catch (err) {
    console.error("[Zenith Infra] ntfy push failed:", err);
    return false;
  }
}

async function sendTelegramNotification(lead: LeadRecord): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) return false;

  const text = [
    `🏢 *New Zenith Infra Inquiry*`,
    `*Ref:* \`${lead.id}\``,
    `*Name:* ${lead.name}`,
    `*Phone:* ${lead.phone}`,
    lead.email ? `*Email:* ${lead.email}` : null,
    lead.city ? `*City:* ${lead.city}` : null,
    lead.property ? `*Project:* ${lead.property}` : null,
    lead.inquiryType ? `*Inquiry:* ${lead.inquiryType}` : null,
    lead.message ? `*Message:* ${lead.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[Zenith Infra] Telegram notification failed:", err);
    return false;
  }
}

async function sendWebhookNotification(lead: LeadRecord): Promise<boolean> {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event: "zenith_infra.lead.created",
        lead,
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[Zenith Infra] Webhook notification failed:", err);
    return false;
  }
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const filePath = path.join(process.cwd(), "leads.json");
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return NextResponse.json({ ok: true, leads: Array.isArray(parsed) ? parsed : [] });
  } catch {
    return NextResponse.json({ ok: true, leads: [] });
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<ContactPayload>;
    const name = body.name?.trim() || "";
    const phone = body.phone?.trim() || "";

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "Full name and mobile number are required." },
        { status: 400 }
      );
    }

    const lead: LeadRecord = {
      id: `ZI-${Date.now().toString(36).toUpperCase()}`,
      name,
      phone,
      email: body.email?.trim() || undefined,
      city: body.city?.trim() || undefined,
      property: body.property?.trim() || undefined,
      inquiryType: body.inquiryType?.trim() || "Site Visit",
      message: body.message?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    const [saved, ntfy, telegram, webhook] = await Promise.all([
      saveLeadLocally(lead),
      sendNtfyNotification(lead),
      sendTelegramNotification(lead),
      sendWebhookNotification(lead),
    ]);

    console.info("[Zenith Infra] New lead received:", lead.id, {
      name: lead.name,
      city: lead.city,
      property: lead.property,
      channels: { saved, ntfy, telegram, webhook },
    });

    return NextResponse.json({
      ok: true,
      leadId: lead.id,
      channels: { saved, ntfy, telegram, webhook },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
