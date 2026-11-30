"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";

export default function EnquiryForm({ topics }: { topics: string[] }) {
  const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim();
  const endpoint = formId && /^[a-z0-9]+$/i.test(formId)
    ? `https://formspree.io/f/${formId}`
    : undefined;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") confirmation.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint || status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("subject", `[Portfolio enquiry] ${data.get("topic")}`);
    setStatus("sending");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        setStatus("failed");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="contact-form" method="post" action={endpoint} onSubmit={submit}>
      <div role="status">
        {status === "sent" && (
          <div className="contact-form-success" ref={confirmation} tabIndex={-1}>
            <CircleCheck size={24} aria-hidden="true" />
            <div>
              <strong>Enquiry submitted successfully</strong>
              <p>Thank you for getting in touch.</p>
            </div>
          </div>
        )}
      </div>
      <fieldset disabled={status === "sending"}>
        <div className="contact-form-row">
          <label>Full name <span aria-hidden="true">*</span>
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label>Email address <span aria-hidden="true">*</span>
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
        </div>
        <label>Phone number (optional)
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            pattern={String.raw`\+?[0-9](?:[ \-]?[0-9]){6,14}`}
            maxLength={30}
            aria-describedby="enquiry-phone-hint"
            title="Enter 7 to 15 digits. A leading +, spaces, and hyphens are allowed."
            onInput={(event) => event.currentTarget.setCustomValidity("")}
            onInvalid={(event) => event.currentTarget.setCustomValidity("Enter 7 to 15 digits. A leading +, spaces, and hyphens are allowed.")}
          />
          <small id="enquiry-phone-hint">Use 7 to 15 digits. Include the country code for international numbers.</small>
        </label>
        <label>Enquiry type <span aria-hidden="true">*</span>
          <select name="topic" defaultValue="" required>
            <option value="" disabled>Select a topic</option>
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </label>
        <label>Your enquiry <span aria-hidden="true">*</span>
          <textarea name="message" rows={4} required maxLength={4000} />
        </label>
        <input name="subject" type="hidden" value="[Portfolio enquiry] New message" />
        <button className="btn btn-primary" type="submit" disabled={!endpoint}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </fieldset>
      {!endpoint && <p>Online enquiries are currently unavailable.</p>}
      <div role="status">
        {status === "failed" && <p>We couldn’t confirm submission. Your enquiry is still here if you want to try again.</p>}
      </div>
    </form>
  );
}
