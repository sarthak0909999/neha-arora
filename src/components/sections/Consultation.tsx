// file: src/components/sections/Consultation.tsx
// SECTION 09 — Private consultation. The one inverted band on the page.
// Form validates client-side and hands off to WhatsApp with a prefilled
// message. There is NO booking system behind this — the disclosure says so.
// Contact details are placeholders until the client approves real ones.

"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { consultation, site } from "@/config/site";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitRise } from "@/components/motion/Reveal";

type Errors = { name?: string; phone?: string };

export function Consultation() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const validate = (): boolean => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please share your name.";
    if (!/^[+]?[\d\s-]{8,}$/.test(phone.trim())) next.phone = "A reachable phone number, please.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const body = [
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      occasion ? `Occasion: ${occasion}` : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    const url = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="consultation"
      data-cursor-dark
      className="bg-charcoal py-24 text-ivory md:py-32"
      aria-labelledby="consultation-title"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-16 px-6 md:px-[6vw] lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="mb-8 font-sans text-[0.64rem] uppercase tracking-[0.34em] text-gold">
            Private Consultation
          </p>
          <h2
            id="consultation-title"
            className="font-display text-[clamp(2.3rem,4.6vw,4rem)] font-light leading-[1.03] text-ivory"
          >
            <SplitRise text={consultation.heading} />
          </h2>
          <p className="mt-8 max-w-[42ch] text-[1.02rem] leading-relaxed text-ivory/70">
            {consultation.body}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-sans text-[0.68rem] uppercase tracking-[0.22em] text-ivory/45">
            <span>{site.contact.email}</span>
            <span>{site.contact.phone}</span>
            <span>Placeholder contact details</span>
          </div>
        </div>

        <form className="lg:col-span-5 lg:col-start-8" onSubmit={onSubmit} noValidate>
          <div className="mb-10">
            <label htmlFor="c-name" className="mb-2 block font-sans text-[0.6rem] uppercase tracking-[0.26em] text-ivory/45">
              {consultation.fields.name}
            </label>
            <input
              id="c-name"
              className="field field-dark"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
            />
            {errors.name && (
              <p role="alert" className="mt-2 font-sans text-[0.66rem] tracking-[0.08em] text-gold">
                {errors.name}
              </p>
            )}
          </div>

          <div className="mb-10">
            <label htmlFor="c-phone" className="mb-2 block font-sans text-[0.6rem] uppercase tracking-[0.26em] text-ivory/45">
              {consultation.fields.phone}
            </label>
            <input
              id="c-phone"
              className="field field-dark"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91"
              inputMode="tel"
              autoComplete="tel"
            />
            {errors.phone && (
              <p role="alert" className="mt-2 font-sans text-[0.66rem] tracking-[0.08em] text-gold">
                {errors.phone}
              </p>
            )}
          </div>

          <div className="mb-10">
            <label htmlFor="c-occasion" className="mb-2 block font-sans text-[0.6rem] uppercase tracking-[0.26em] text-ivory/45">
              {consultation.fields.occasion}
            </label>
            <select
              id="c-occasion"
              className="field field-dark"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
            >
              <option value="">Select an occasion</option>
              {consultation.occasions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-12">
            <label htmlFor="c-message" className="mb-2 block font-sans text-[0.6rem] uppercase tracking-[0.26em] text-ivory/45">
              {consultation.fields.message}
            </label>
            <textarea
              id="c-message"
              className="field field-dark resize-none"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your vision"
            />
          </div>

          <Magnetic strength={0.16}>
            <button
              type="submit"
              data-cursor="knot"
              className="group flex items-center gap-3 border border-ivory bg-ivory px-10 py-4 font-sans text-[0.7rem] uppercase tracking-[0.26em] text-charcoal transition-colors duration-500 hover:bg-transparent hover:text-ivory"
            >
              <MessageCircle size={14} strokeWidth={1.4} />
              {consultation.cta}
            </button>
          </Magnetic>

          <p className="mt-6 max-w-[46ch] text-[0.74rem] leading-relaxed text-ivory/40">
            {consultation.disclosure}
          </p>
        </form>
      </div>
    </section>
  );
}