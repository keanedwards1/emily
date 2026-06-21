// Standard POST submission so FormSubmit's reCAPTCHA challenge runs.
// Flow: submit → Google reCAPTCHA page → redirect to /contact/thank-you.
//
// SETUP: replace the action endpoint below with your FormSubmit hashed alias
// (looks like https://formsubmit.co/el/xxxxxx). Get it by entering Emily's
// email at formsubmit.co — this keeps her address out of the page source.
// TEMPORARY: plain-email endpoint for first-time activation. After Emily
// confirms the activation email, swap this for her hashed alias
// (https://formsubmit.co/el/xxxxxx) to keep her address out of the page source.
const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/emilyemikobusiness@gmail.com";

export function IntakeForm() {
  const inputClass =
    "w-full bg-void border border-film/15 px-4 py-3 font-mono text-sm text-silver placeholder:text-fog/30 outline-none transition focus:border-film/50 focus:bg-char";

  return (
    <form
      action={FORMSUBMIT_ENDPOINT}
      method="POST"
      className="film-card film-corners relative p-6 sm:p-8 space-y-5"
    >
      {/* FormSubmit configuration */}
      <input type="hidden" name="_subject" value="New message from emilymurotake.com" />
      <input type="hidden" name="_template" value="table" />
      <input
        type="hidden"
        name="_next"
        value="https://emily-murotake-portfolio.vercel.app/contact/thank-you"
      />
      {/* Honeypot — bots fill this, humans never see it */}
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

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

      <label className="block space-y-2">
        <span className="scene-label text-fog/60">Subject</span>
        <input
          name="subject"
          className={inputClass}
          placeholder="What's this about?"
        />
      </label>

      <label className="block space-y-2">
        <span className="scene-label text-fog/60">Message</span>
        <textarea
          required
          name="message"
          rows={6}
          className={inputClass}
          placeholder="Share a few details — Emily will get back to you."
        />
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          className="border border-film/60 bg-film/10 px-8 py-3 font-mono text-[0.65rem] tracking-[0.2em] uppercase text-film hover:bg-film hover:text-void transition-all duration-200"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
