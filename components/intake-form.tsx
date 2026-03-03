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

    const subject = encodeURIComponent(`Project Inquiry - ${name || "New Lead"}`);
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

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-[1.75rem] border border-black/10 bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-sm text-coal/80">
          Name
          <input
            required
            name="name"
            className="w-full rounded-xl border border-black/15 bg-porcelain px-3 py-2 text-coal outline-none transition focus:border-copper/70"
            placeholder="Your name"
          />
        </label>
        <label className="space-y-1 text-sm text-coal/80">
          Email
          <input
            required
            type="email"
            name="email"
            className="w-full rounded-xl border border-black/15 bg-porcelain px-3 py-2 text-coal outline-none transition focus:border-copper/70"
            placeholder="you@company.com"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-sm text-coal/80">
          Timeline
          <input
            name="timeline"
            className="w-full rounded-xl border border-black/15 bg-porcelain px-3 py-2 text-coal outline-none transition focus:border-copper/70"
            placeholder="Q2 2026"
          />
        </label>
        <label className="space-y-1 text-sm text-coal/80">
          Scope
          <input
            name="scope"
            className="w-full rounded-xl border border-black/15 bg-porcelain px-3 py-2 text-coal outline-none transition focus:border-copper/70"
            placeholder="Pilot, short, branded film"
          />
        </label>
      </div>
      <label className="space-y-1 text-sm text-coal/80">
        Project details
        <textarea
          required
          name="message"
          rows={6}
          className="w-full rounded-xl border border-black/15 bg-porcelain px-3 py-2 text-coal outline-none transition focus:border-copper/70"
          placeholder="Share goals, audience, desired deliverables, and budget range."
        />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="rounded-full bg-copper px-6 py-3 text-sm font-semibold text-coal transition hover:bg-ember hover:text-porcelain"
        >
          Start Inquiry by Email
        </button>
        {status === "ready" ? (
          <p className="text-xs tracking-[0.08em] text-ember">
            Email draft opened with your project details.
          </p>
        ) : null}
      </div>
    </form>
  );
}
