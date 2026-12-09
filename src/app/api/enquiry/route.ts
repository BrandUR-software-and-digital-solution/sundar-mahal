import { NextResponse } from "next/server";
import { venues } from "@/lib/venues";
import { waLink } from "@/lib/site";

type EnquiryPayload = {
  name?: string;
  phone?: string;
  email?: string;
  hall?: string;
  eventType?: string;
  date?: string;
  slot?: string;
  guests?: string | number;
  notes?: string;
};

export async function POST(req: Request) {
  let body: EnquiryPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const name = (body.name ?? "").trim();
  const phoneRaw = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim();
  const hall = (body.hall ?? "").trim();
  const eventType = (body.eventType ?? "").trim();
  const date = (body.date ?? "").trim();
  const slot = (body.slot ?? "").trim();
  const guests = Number(body.guests);
  const notes = (body.notes ?? "").trim();

  const digits = phoneRaw.replace(/\D/g, "");
  const local = digits.startsWith("91") ? digits.slice(2) : digits;

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid customer name." },
      { status: 400 },
    );
  }
  if (!/^[6-9]\d{9}$/.test(local)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid 10-digit Indian mobile number." },
      { status: 400 },
    );
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (!hall || !eventType || !date || Number.isNaN(guests) || guests < 1) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required booking details." },
      { status: 400 },
    );
  }

  const venueLabel =
    venues.find((v) => v.slug === hall)?.name ??
    (hall === "unsure" ? "Not sure yet — please advise" : hall);

  const dateLabel = new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const referenceId = `SSM-${date.replace(/-/g, "")}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

  const whatsappMessage = [
    `Booking Enquiry (${referenceId}) — Sri Sundar Mahal`,
    "",
    `Name: ${name}`,
    `Mobile: ${phoneRaw}`,
    email ? `Email: ${email}` : null,
    `Interested Mahal: ${venueLabel}`,
    `Event Type: ${eventType}`,
    `Preferred Date: ${dateLabel}`,
    slot ? `Preferred Time: ${slot}` : null,
    `Expected Guests: ${guests}`,
    notes ? `Additional Requirements: ${notes}` : null,
    "",
    "Please let me know availability and tariff details.",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const whatsappUrl = waLink(whatsappMessage);
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          name,
          phone: phoneRaw,
          email: email || undefined,
          hall,
          hallName: venueLabel,
          eventType,
          date,
          slot: slot || undefined,
          guests,
          notes: notes || undefined,
        }),
        signal: AbortSignal.timeout(6000),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Our enquiry server could not record your request right now. Please send via WhatsApp or call us directly.",
            whatsappUrl,
          },
          { status: 502 },
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "webhook",
        referenceId,
        whatsappUrl,
        summary: whatsappMessage,
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Network timeout reaching the enquiry endpoint. Please continue via WhatsApp or call us directly.",
          whatsappUrl,
        },
        { status: 504 },
      );
    }
  }

  // No external webhook configured: return validated handoff payload honestly
  return NextResponse.json({
    ok: true,
    mode: "whatsapp_handoff",
    referenceId,
    whatsappUrl,
    summary: whatsappMessage,
  });
}

