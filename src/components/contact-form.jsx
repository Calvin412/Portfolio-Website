"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import MagneticButton from "@/components/magnetic-button";
import SectionHeading from "@/components/section-heading";
import { site } from "@/data/site";

const initialForm = {
  name: "",
  email: "",
  type: "Freelance project",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const subject = `Portfolio inquiry — ${form.type}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project type: ${form.type}`,
      "",
      form.message,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const inputClasses =
    "w-full rounded-2xl border border-line bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12">
        <div>
          <SectionHeading
            label="Contact"
            title="Have a project in mind?"
            description="This form uses mailto for now. Connect it to a backend or email service later when the time is right."
          />

          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:bg-accent-soft"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-background text-accent">
                <Mail size={17} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.16em] text-muted">Email</span>
                <span className="block text-sm font-medium text-foreground">{site.email}</span>
              </span>
              <ArrowUpRight size={16} className="ml-auto text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-background text-accent">
                <MapPin size={17} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.16em] text-muted">Availability</span>
                <span className="block text-sm font-medium text-foreground">{site.location}</span>
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="transition-colors hover:text-foreground"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
                Name
              </span>
              <input
                className={inputClasses}
                type="text"
                name="name"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Your name"
                required
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
                Email
              </span>
              <input
                className={inputClasses}
                type="email"
                name="email"
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>
          </div>

          <label className="mt-4 block">
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Project type
            </span>
            <select
              className={inputClasses}
              name="type"
              value={form.type}
              onChange={(event) => update("type", event.target.value)}
            >
              <option>Freelance project</option>
              <option>Internship opportunity</option>
              <option>Collaboration</option>
              <option>Question</option>
            </select>
          </label>

          <label className="mt-4 block">
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Message
            </span>
            <textarea
              className={`${inputClasses} min-h-36 resize-y`}
              name="message"
              value={form.message}
              onChange={(event) => update("message", event.target.value)}
              placeholder="Tell me a little about what you have in mind..."
              required
            />
          </label>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs leading-5 text-muted">
              Submitting opens your email app with the details prefilled.
            </p>
            <MagneticButton
              type="submit"
              className="bg-accent px-6 py-3 text-white hover:bg-accent/85"
            >
              Send message
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </form>
      </div>
    </section>
  );
}
