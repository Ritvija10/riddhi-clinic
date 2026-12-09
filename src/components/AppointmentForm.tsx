"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { contact, whatsappLink } from "@/data/content";
import { MAX_DAYS_AHEAD, addDays, longDate, shortDate, todayInTz } from "@/lib/dates";
import PillButton from "./PillButton";
import { fadeUp, stagger } from "./Reveal";


const ease = [0.22, 1, 0.36, 1] as const;

type Values = { firstName: string; lastName: string; email: string; age: string; date: string };
type Errors = Partial<Record<keyof Values, string>>;

function Field({
  id, label, error, hint, full, children,
}: { id: string; label: string; error?: string; hint?: string; full?: boolean; children: React.ReactNode }) {
  return (
    <motion.div className={`field${error ? " invalid" : ""}${full ? " full" : ""}`} variants={fadeUp}>
      <label htmlFor={id}>{label}</label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="e" className="err" role="alert"
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
          >
            {error}
          </motion.p>
        ) : hint ? (
          <p className="hint">{hint}</p>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

export default function AppointmentForm() {
  const [values, setValues] = useState<Values>({ firstName: "", lastName: "", email: "", age: "", date: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [range, setRange] = useState<{ min: string; max: string } | null>(null);
  const [result, setResult] = useState<{ waUrl: string; name: string; date: string } | null>(null);

  // "Today" is the clinic's date (timezone set via NEXT_PUBLIC_CLINIC_TZ), same rule the API enforces.
  useEffect(() => {
    const today = todayInTz();
    setRange({ min: today, max: addDays(today, MAX_DAYS_AHEAD) });
  }, []);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function validate(): Errors {
    const e: Errors = {};
    if (!values.firstName.trim()) e.firstName = "Enter your first name.";
    if (!values.lastName.trim()) e.lastName = "Enter your last name.";
    if (!values.email.trim()) e.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) e.email = "Enter a valid email address.";
    const age = Number(values.age);
    if (!values.age) e.age = "Enter your age.";
    else if (!Number.isInteger(age) || age < 1 || age > 120) e.age = "Enter an age between 1 and 120.";
    if (!values.date) e.date = "Choose an appointment date.";
    else if (range && values.date < range.min) e.date = "Choose today or a later date.";
    else if (range && values.date > range.max)
      e.date = `Appointments can only be booked up to ${MAX_DAYS_AHEAD} days in advance (latest: ${shortDate(range.max)}).`;
    return e;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();

    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    const patient = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      age: values.age,
      date: values.date,
    };

    const message = [
      "Hello Riddhi Clinic!",
      "",
      "I would like to schedule an appointment.",
      "",
      "Patient Details:",
      `Name: ${patient.firstName} ${patient.lastName}`,
      `Email: ${patient.email}`,
      `Age: ${patient.age}`,
      `Appointment Date: ${longDate(patient.date)}`,
    ].join("\n");

    const waUrl = `${whatsappLink}?text=${encodeURIComponent(message)}`;

    // Must run synchronously inside the click so the browser doesn't treat it as a blocked popup.
    window.open(waUrl, "_blank", "noopener");

    setResult({ waUrl, name: patient.firstName, date: longDate(patient.date) });
    setValues({ firstName: "", lastName: "", email: "", age: "", date: "" });
    setErrors({});
  }

  useEffect(() => {
    if (!result) return;
    const t = setTimeout(() => setResult(null), 7000);
    return () => clearTimeout(t);
  }, [result]);

  return (
    <div className="form-card">
      <form onSubmit={onSubmit} noValidate>
        <h2 className="display">{contact.formTitle}</h2>
        <motion.div
          className="form-grid" variants={stagger(0.08)} initial="hidden" whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          <Field id="firstName" label="First name*" error={errors.firstName}>
            <input id="firstName" placeholder="Enter first name" value={values.firstName} onChange={set("firstName")}suppressHydrationWarning />
          </Field>
          <Field id="lastName" label="Last name*" error={errors.lastName}>
            <input id="lastName" placeholder="Enter last name" value={values.lastName} onChange={set("lastName")} suppressHydrationWarning/>
          </Field>
          <Field id="email" label="Email*" error={errors.email} full>
            <input id="email" type="email" placeholder="Enter email" value={values.email} onChange={set("email")} suppressHydrationWarning />
          </Field>
          <Field id="age" label="Age*" error={errors.age}>
            <input id="age" type="number" inputMode="numeric" min={1} max={120} placeholder="Enter age" value={values.age} onChange={set("age")} suppressHydrationWarning />
          </Field>
          <Field
            id="date" label="Appointment date*" error={errors.date}
            hint={range ? `Available ${shortDate(range.min)} – ${shortDate(range.max)}` : undefined}
          >
            <input id="date" type="date" min={range?.min} max={range?.max} value={values.date} placeholder="Select date" onChange={set("date")} suppressHydrationWarning />
          </Field>
        </motion.div>

        <div className="form-foot">
          <PillButton type="submit">Book on WhatsApp</PillButton>
        </div>
      </form>
    </div>
  );
}
