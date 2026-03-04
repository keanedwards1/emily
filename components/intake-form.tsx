"use client";

import { FormEvent, useState } from "react";

export function IntakeForm() {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.toString().trim() ?? "";
    const email = formData.get("email")?.toString().trim() ?? "";
    const timeline = formData.get("timeline")?.toString().trim() ?? "";
    const scope = formData.get("scope")?.toString().trim() ?? "";
    const message = formData.get("message")?.toString().trim() ?? "";

    const subject = encodeURIComponent(`Project Inquiry — ${name || "New Lead"}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Target timeline: ${timeline}`,
        `Scope: ${scope}`,
        "",
        "Project details:",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:hello@emilymurotake.com?subject=${subject}&body=${body}`;
    setStatus("ready");
  }

  const inputClass =
    "w-full bg-void border border-film/15 px-4 py-3 font-mono text-sm text-silver placeholder:text-fog/30 outline-none transition focus:border-film/50 focus:bg-char";

  return (
    <form
      onSubmit={handleSubmit}
      className="film-card film-corners relative p-6 sm:p-8 space-y-5"
    >
      {/* Form header */}
      <div className="flex items-center gap-3 mb-6 pb-5 border-b border-film/10">
        <span className="sprocket" />
        <span className="scene-label">Intake Form</span>
        <div className="flex-1 h-px bg-film/10" />
        <span className="film-meta text-fog/35">FORM-EM-001</span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="scene-label text-fog/60">Name</span>
          <input
            required
            name="name"
            className={inputClass}
            placeholder="Your name"
          />
        </label>
        <label className="block space-y-2">
          <span className="scene-label text-fog/60">Email</span>
          <input
            required
            type="email"
            name="email"
            className={inputClass}
            placeholder="you@company.com"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="scene-label text-fog/60">Timeline</span>
          <input
            name="timeline"
            className={inputClass}
            placeholder="Q3 2026"
          />
        </label>
        <label className="block space-y-2">
          <span className="scene-label text-fog/60">Scope</span>
          <input
            name="scope"
            className={inputClass}
            placeholder="Pilot, short, branded film"
          />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="scene-label text-fog/60">Project Details</span>
        <textarea
          required
          name="message"
          rows={6}
          className={inputClass}
          placeholder="Goals, audience, deliverables, and budget range."
        />
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          className="border border-film/60 bg-film/10 px-8 py-3 font-mono text-[0.65rem] tracking-[0.2em] uppercase text-film hover:bg-film hover:text-void transition-all duration-200"
        >
          Send Inquiry
        </button>
        {status === "ready" && (
          <span className="scene-label text-film/70">
            ✓ Email draft opened.
          </span>
        )}
      </div>
    </form>
  );
}
