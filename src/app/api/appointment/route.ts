import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { MAX_DAYS_AHEAD, addDays, longDate, todayInTz } from "@/lib/dates";

export const runtime = "nodejs";

type Patient = { firstName: string; lastName: string; email: string; age: number; date: string };

const clean = (s: string) => s.replace(/\s+/g, " ").trim();
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function validate(b: any): { patient?: Patient; error?: string } {
  const firstName = clean(String(b?.firstName ?? ""));
  const lastName = clean(String(b?.lastName ?? ""));
  const email = String(b?.email ?? "").trim();
  const age = Number(b?.age);
  const date = String(b?.date ?? "");

  if (!firstName || !lastName || firstName.length > 60 || lastName.length > 60) return { error: "Enter your first and last name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return { error: "Enter a valid email address." };
  if (!Number.isInteger(age) || age < 1 || age > 120) return { error: "Enter an age between 1 and 120." };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { error: "Choose an appointment date." };

  const today = todayInTz();
  if (date < today) return { error: "Choose today or a later date." };
  if (date > addDays(today, MAX_DAYS_AHEAD))
    return { error: `Appointments can only be booked up to ${MAX_DAYS_AHEAD} days in advance.` };

  return { patient: { firstName, lastName, email, age, date } };
}

async function notifyClinic(p: Patient) {
  const { WHATSAPP_TOKEN: token, WHATSAPP_PHONE_NUMBER_ID: id, CLINIC_WHATSAPP_NUMBER: to } = process.env;
  const template = process.env.WHATSAPP_TEMPLATE_NAME;
  if (!token || !id || !to) throw new Error("WhatsApp is not configured");

  const name = `${p.firstName} ${p.lastName}`;
  const when = longDate(p.date);

  const payload = template
    ? {
        messaging_product: "whatsapp", to, type: "template",
        template: {
          name: template,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" },
          // Template body: "There's a new patient! Name: {{1}} | Email: {{2}} | Age: {{3}} | Appointment: {{4}}"
          components: [{ type: "body", parameters: [name, p.email, String(p.age), when].map((text) => ({ type: "text", text })) }],
        },
      }
    : {
        messaging_product: "whatsapp", to, type: "text",
        text: { body: `There's a new patient!\nName: ${name}\nEmail: ${p.email}\nAge: ${p.age}\nAppointment date: ${when}` },
      };

  const res = await fetch(`https://graph.facebook.com/v21.0/${id}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`WhatsApp API ${res.status}: ${await res.text()}`);
}

async function emailPatient(p: Patient) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) throw new Error("SMTP is not configured");

  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  const when = longDate(p.date);

  await transporter.sendMail({
    from: MAIL_FROM || SMTP_USER,
    to: p.email,
    subject: "Your appointment at Riddhi Clinic",
    text: `Hello ${p.firstName}, your appointment has been booked for ${when} at Riddhi Clinic.`,
    html: `<p>Hello ${esc(p.firstName)},</p><p>Your appointment has been booked for <strong>${esc(when)}</strong> at Riddhi Clinic.</p><p>— Riddhi Clinic</p>`,
  });
}

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const { patient, error } = validate(body);
  if (!patient) return NextResponse.json({ error }, { status: 400 });

  const [wa, mail] = await Promise.allSettled([notifyClinic(patient), emailPatient(patient)]);
  if (wa.status === "rejected") console.error("WhatsApp failed:", wa.reason);
  if (mail.status === "rejected") console.error("Email failed:", mail.reason);

  // The clinic must be notified for the booking to count; a failed confirmation email is reported but not fatal.
  if (wa.status === "rejected")
    return NextResponse.json({ error: "We couldn't send your request to the clinic. Please try again." }, { status: 502 });

  return NextResponse.json({ ok: true, emailSent: mail.status === "fulfilled" });
}
