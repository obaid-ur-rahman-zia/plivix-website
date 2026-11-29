"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "emailjs-com";

const NEEDS = ["Website or app", "AI systems", "Plivix ERP", "Something else"];
const BUDGETS = ["Under $5k", "$5k – $15k", "$15k+", "Not sure yet"];

// EmailJS settings carried over from the previous contact form.
const EMAILJS_SERVICE = "service_h5px9eg";
const EMAILJS_OWNER_TEMPLATE = "template_s7qxn9l";
const EMAILJS_SENDER_TEMPLATE = "template_4rnbj33";
const EMAILJS_PUBLIC_KEY = "fnuDw7BBMoDaMZA6t";

function Chips({ legend, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="text-[14px] text-mut">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o;
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(on ? "" : o)}
              className={`rounded-full border px-4 py-2.5 text-[15px] transition-colors ${
                on ? "border-blue-bright bg-blue text-white" : "border-white/15 text-fg hover:border-white/40"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Field({ id, label, optional, ...props }) {
  const Tag = props.rows ? "textarea" : "input";
  return (
    <div>
      <label htmlFor={id} className="text-[14px] text-mut">
        {label} {optional && <span className="text-mut/60">(optional)</span>}
      </label>
      <Tag
        id={id}
        {...props}
        className="mt-2 w-full border-0 border-b border-white/15 bg-transparent px-0 py-3 text-[18px] text-fg placeholder:text-mut/50 focus:border-blue-bright focus:outline-none focus:ring-0"
      />
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", need: "", budget: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target ? e.target.value : e }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE,
        EMAILJS_OWNER_TEMPLATE,
        {
          name: form.name,
          email: form.email,
          company: form.company,
          service: [form.need, form.budget && `Budget: ${form.budget}`].filter(Boolean).join(" · "),
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      await emailjs.send(
        EMAILJS_SERVICE,
        EMAILJS_SENDER_TEMPLATE,
        { name: form.name, email: form.email, title: form.need || "your project" },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
    } catch (err) {
      console.error("Email sending failed:", err);
      setStatus("error");
    }
  };

  return (
    <main className="bg-ink pb-28 pt-36 md:pt-44">
      <div className="mx-auto grid max-w-[1360px] gap-16 px-5 md:grid-cols-[1fr_1.25fr] md:px-10">
        <div>
          <p className="font-script text-[40px] leading-none text-blue-soft">let&apos;s talk</p>
          <h1 className="mt-2 text-[44px] font-medium leading-[1.02] tracking-[-0.035em] text-fg md:text-[72px]">
            Tell us about your project.
          </h1>
          <p className="mt-6 max-w-md text-[18px] leading-relaxed text-mut">
            We reply within one business day with next steps and a time for a free consultation.
          </p>
          <dl className="mt-12 grid gap-6 text-[16px]">
            <div>
              <dt className="text-[13px] uppercase tracking-[0.14em] text-mut">Email</dt>
              <dd className="mt-1"><a href="mailto:contact@plivix-tech.com" className="text-fg hover:text-blue-soft">contact@plivix-tech.com</a></dd>
            </div>
            <div>
              <dt className="text-[13px] uppercase tracking-[0.14em] text-mut">Phone & WhatsApp</dt>
              <dd className="mt-1 flex flex-col">
                <a href="https://wa.me/923706014905" className="text-fg hover:text-blue-soft">+92 370 6014905 · Pakistan</a>
                <a href="tel:+8801641682637" className="text-fg hover:text-blue-soft">+880 1641 682637 · Bangladesh</a>
              </dd>
            </div>
            <div>
              <dt className="text-[13px] uppercase tracking-[0.14em] text-mut">Hours</dt>
              <dd className="mt-1 text-fg">Sunday to Thursday, 9:00 to 18:00 (UTC+6)</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-white/10 bg-ink-2 p-6 md:p-10">
          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div key="sent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[420px] flex-col justify-center">
                <p className="font-script text-[44px] leading-none text-flare">thank you</p>
                <h2 className="mt-3 text-[36px] font-medium tracking-[-0.03em] text-fg">Your message is with us.</h2>
                <p className="mt-4 max-w-md text-[17px] text-mut">
                  We&apos;ve sent a confirmation to {form.email}. Expect a reply within one business day.
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0, y: -20 }} className="flex flex-col gap-8" noValidate={false}>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field id="name" label="Your name" required autoComplete="name" value={form.name} onChange={set("name")} />
                  <Field id="email" label="Work email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} />
                </div>
                <Field id="company" label="Company" optional autoComplete="organization" value={form.company} onChange={set("company")} />
                <Chips legend="What do you need?" options={NEEDS} value={form.need} onChange={set("need")} />
                <Chips legend="Budget" options={BUDGETS} value={form.budget} onChange={set("budget")} />
                <Field
                  id="message"
                  label="Tell us a little about it"
                  rows={4}
                  required
                  placeholder="What should it do? Who will use it?"
                  value={form.message}
                  onChange={set("message")}
                />
                {status === "error" && (
                  <p role="alert" className="text-[15px] text-flare">
                    Something went wrong sending your message. Please email contact@plivix-tech.com instead.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="self-start rounded-full border border-blue-bright/60 bg-blue px-8 py-4 text-[16px] font-medium text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
