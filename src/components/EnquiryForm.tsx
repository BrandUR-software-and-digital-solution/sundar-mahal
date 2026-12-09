"use client";

import { useEffect, useState } from "react";
import { eventTypes, venues } from "@/lib/venues";
import { site, waLink } from "@/lib/site";

type Fields = {
  name: string;
  phone: string;
  email: string;
  hall: string;
  eventType: string;
  date: string;
  slot: string;
  guests: string;
  notes: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

type SubmitResult = {
  referenceId: string;
  whatsappUrl: string;
  summary: string;
};

const slots = ["Morning", "Afternoon", "Evening", "Full day"];
const today = () => new Date().toISOString().slice(0, 10);

export default function EnquiryForm({
  defaultHall,
  defaultDate,
}: {
  defaultHall?: string;
  defaultDate?: string;
}) {
  const [f, setF] = useState<Fields>({
    name: "",
    phone: "",
    email: "",
    hall: defaultHall ?? "",
    eventType: "",
    date: defaultDate ?? "",
    slot: "",
    guests: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState<SubmitResult | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedHall = venues.find(
      (venue) => venue.slug === params.get("hall"),
    )?.slug;
    const requestedDate = params.get("date");
    const validDate =
      requestedDate && /^\d{4}-\d{2}-\d{2}$/.test(requestedDate)
        ? requestedDate
        : undefined;

    if (!requestedHall && !validDate) return;
    setF((prev) => ({
      ...prev,
      hall: defaultHall ?? requestedHall ?? prev.hall,
      date: defaultDate ?? validDate ?? prev.date,
    }));
  }, [defaultDate, defaultHall]);

  const set = (k: keyof Fields) => (v: string) => {
    setF((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const validate = (values: Fields): Errors => {
    const e: Errors = {};
    if (values.name.trim().length < 2) {
      e.name = "Please enter your full name.";
    }
    const digits = values.phone.replace(/\D/g, "");
    const local = digits.startsWith("91") ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(local)) {
      e.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
      e.email = "That email address does not look right.";
    }
    if (!values.hall) e.hall = "Choose an interested mahal, or pick “Not sure yet”.";
    if (!values.eventType) e.eventType = "Choose the event type.";
    if (!values.date) {
      e.date = "Choose your preferred event date.";
    } else if (values.date < today()) {
      e.date = "Please choose a future date.";
    }
    if (!values.guests) {
      e.guests = "An approximate guest count is fine.";
    } else if (Number(values.guests) < 1 || Number(values.guests) > 20000) {
      e.guests = "Enter a guest count between 1 and 20,000.";
    }
    return e;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(f);
    setErrors(nextErrors);
    setTouched({
      name: true,
      phone: true,
      email: true,
      hall: true,
      eventType: true,
      date: true,
      guests: true,
    });
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }

    const venueLabel =
      venues.find((venue) => venue.slug === f.hall)?.name ??
      (f.hall === "unsure" ? "Not sure yet — please advise" : f.hall);
    const dateLabel = new Date(`${f.date}T00:00:00`).toLocaleDateString(
      "en-IN",
      { day: "numeric", month: "long", year: "numeric" },
    );
    const referenceId = `SSM-${f.date.replace(/-/g, "")}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;
    const summary = [
      `Booking Enquiry (${referenceId}) — Sri Sundar Mahal`,
      "",
      `Name: ${f.name.trim()}`,
      `Mobile: ${f.phone.trim()}`,
      f.email.trim() ? `Email: ${f.email.trim()}` : null,
      `Interested Mahal: ${venueLabel}`,
      `Event Type: ${f.eventType}`,
      `Preferred Date: ${dateLabel}`,
      f.slot ? `Preferred Time: ${f.slot}` : null,
      `Expected Guests: ${Number(f.guests)}`,
      f.notes.trim() ? `Additional Requirements: ${f.notes.trim()}` : null,
      "",
      "Please let me know availability and tariff details.",
    ]
      .filter((line) => line !== null)
      .join("\n");
    const whatsappUrl = waLink(summary);

    setResult({ referenceId, whatsappUrl, summary });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  if (result) {
    return (
      <div className="card p-7 md:p-10">
        <p className="eyebrow">
          Enquiry ready for WhatsApp · {result.referenceId}
        </p>
        <h2 className="d3 mt-3 text-charcoal-900">
          Send your prepared enquiry on WhatsApp
        </h2>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-charcoal-600">
          Your enquiry details have been validated and formatted below. Send the
          message in the WhatsApp tab (or click the button below) to reach our
          bookings desk directly.
        </p>
        <pre className="mt-6 max-h-64 overflow-auto whitespace-pre-wrap border border-beige-200 bg-beige-100/60 p-4 text-[12.5px] leading-relaxed text-charcoal-700">
          {result.summary}
        </pre>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Open WhatsApp Enquiry
          </a>
          <a href={`tel:${site.phones[0].tel}`} className="btn btn-outline">
            Call {site.phones[0].number}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="link-quiet mt-6"
        >
          Edit enquiry details
        </button>
      </div>
    );
  }

  const errorText = (k: keyof Fields) =>
    touched[k] && errors[k] ? (
      <p id={`err-${k}`} className="mt-1.5 text-[12px] text-maroon-600">
        {errors[k]}
      </p>
    ) : null;

  const fieldClass = (k: keyof Fields) =>
    [
      "w-full rounded-[2px] border bg-white px-3.5 py-3 text-[15px] text-charcoal-900 outline-none transition-colors placeholder:text-charcoal-400/70",
      touched[k] && errors[k]
        ? "border-maroon-500"
        : "border-beige-300 focus:border-maroon-800",
    ].join(" ");

  const label = (text: string, required?: boolean) => (
    <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal-600">
      {text}
      {required ? (
        <span className="ml-1 text-maroon-600" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="ml-1 text-[10px] normal-case tracking-normal text-charcoal-400">
          (optional)
        </span>
      )}
    </span>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="field-name">{label("Customer Name", true)}</label>
          <input
            id="field-name"
            name="name"
            type="text"
            autoComplete="name"
            value={f.name}
            onChange={(e) => set("name")(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            aria-required="true"
            aria-invalid={Boolean(touched.name && errors.name)}
            aria-describedby={errors.name ? "err-name" : undefined}
            className={fieldClass("name")}
            placeholder="e.g. Lakshmi Raman"
          />
          {errorText("name")}
        </div>

        <div>
          <label htmlFor="field-phone">{label("Mobile Number", true)}</label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={f.phone}
            onChange={(e) => set("phone")(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
            aria-required="true"
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            className={fieldClass("phone")}
            placeholder="10-digit mobile"
          />
          {errorText("phone")}
        </div>

        <div>
          <label htmlFor="field-hall">{label("Interested Mahal", true)}</label>
          <select
            id="field-hall"
            name="hall"
            value={f.hall}
            onChange={(e) => set("hall")(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, hall: true }))}
            aria-required="true"
            aria-invalid={Boolean(touched.hall && errors.hall)}
            aria-describedby={errors.hall ? "err-hall" : undefined}
            className={fieldClass("hall")}
          >
            <option value="">Select a mahal</option>
            {venues.map((v) => (
              <option key={v.slug} value={v.slug}>
                {v.name} — {v.capacity}
              </option>
            ))}
            <option value="unsure">Not sure yet — please advise</option>
          </select>
          {errorText("hall")}
        </div>

        <div>
          <label htmlFor="field-eventType">{label("Event Type", true)}</label>
          <select
            id="field-eventType"
            name="eventType"
            value={f.eventType}
            onChange={(e) => set("eventType")(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, eventType: true }))}
            aria-required="true"
            aria-invalid={Boolean(touched.eventType && errors.eventType)}
            aria-describedby={errors.eventType ? "err-eventType" : undefined}
            className={fieldClass("eventType")}
          >
            <option value="">Select event type</option>
            {eventTypes.map((e) => (
              <option key={e.name} value={e.name}>
                {e.name}
              </option>
            ))}
          </select>
          {errorText("eventType")}
        </div>

        <div>
          <label htmlFor="field-date">
            {label("Preferred Event Date", true)}
          </label>
          <input
            id="field-date"
            name="date"
            type="date"
            min={today()}
            value={f.date}
            onChange={(e) => set("date")(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, date: true }))}
            aria-required="true"
            aria-invalid={Boolean(touched.date && errors.date)}
            aria-describedby={errors.date ? "err-date" : undefined}
            className={fieldClass("date")}
          />
          {errorText("date")}
        </div>

        <div>
          <label htmlFor="field-guests">
            {label("Expected Guest Count", true)}
          </label>
          <input
            id="field-guests"
            name="guests"
            type="number"
            inputMode="numeric"
            min={1}
            max={20000}
            value={f.guests}
            onChange={(e) => set("guests")(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, guests: true }))}
            aria-required="true"
            aria-invalid={Boolean(touched.guests && errors.guests)}
            aria-describedby={errors.guests ? "err-guests" : undefined}
            className={fieldClass("guests")}
            placeholder="e.g. 600"
          />
          {errorText("guests")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-email">{label("Email Address")}</label>
          <input
            id="field-email"
            name="email"
            type="email"
            autoComplete="email"
            value={f.email}
            onChange={(e) => set("email")(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            className={fieldClass("email")}
            placeholder="you@example.com"
          />
          {errorText("email")}
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal-600">
            Preferred Time Slot
            <span className="ml-1 text-[10px] normal-case tracking-normal text-charcoal-400">
              (optional)
            </span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {slots.map((s) => {
              const active = f.slot === s;
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={active}
                  onClick={() => set("slot")(active ? "" : s)}
                  className={[
                    "rounded-full border px-4 py-2 text-[12px] transition-colors",
                    active
                      ? "border-maroon-800 bg-maroon-800 text-ivory-50"
                      : "border-beige-300 text-charcoal-600 hover:border-maroon-800",
                  ].join(" ")}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="field-notes">{label("Additional Requirements")}</label>
          <textarea
            id="field-notes"
            name="notes"
            rows={4}
            value={f.notes}
            onChange={(e) => set("notes")(e.target.value)}
            className={`${fieldClass("notes")} resize-y`}
            placeholder="Stage decoration, catering setup, guest rooms, or specific requirements."
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-beige-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[12px] leading-relaxed text-charcoal-400">
          Your details are validated and used only to respond to this booking
          enquiry.
        </p>
        <button type="submit" className="btn btn-primary">
          Enquire About Your Celebration
        </button>
      </div>

      <p aria-live="polite" className="sr-only">
        {Object.keys(errors).length > 0
          ? "There are errors in the form. Please check the highlighted fields."
          : ""}
      </p>
    </form>
  );
}
