"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
const endpoint = process.env.NEXT_PUBLIC_CONTACT_API_URL?.trim().replace(/\/+$/, "");
const inquiryTimelines = [
  "Open to discussion",
  "Within 1–3 months",
  "Within 3–6 months",
  "More than 6 months",
];

export function ProjectBrief({ serviceOptions }: { serviceOptions: { name: string; slug: string }[] }) {
  const [selectedService, setSelectedService] = useState("");
  const [ready, setReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState("");
  const [error, setError] = useState("");
  const requestId = useRef("");
  const inFlight = useRef(false);
  const confirmation = useRef<HTMLElement>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    setSelectedService(serviceOptions.find((service) => service.slug === slug)?.slug ?? "");
    setReady(true);
  }, [serviceOptions]);

  useEffect(() => {
    if (receipt) confirmation.current?.focus();
  }, [receipt]);

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint || inFlight.current || receipt) return;

    const form = new FormData(event.currentTarget);
    const value = (field: string) => String(form.get(field) ?? "").trim();
    if (!value("name") || !value("details")) {
      setError("Enter your name and a brief description of the project.");
      return;
    }
    inFlight.current = true;
    setSubmitting(true);
    setError("");
    try {
      requestId.current ||= crypto.randomUUID();
      const response = await fetch(endpoint, {
        method: "POST",
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId: requestId.current,
          name: value("name"),
          email: value("email"),
          company: value("company"),
          service: value("service"),
          timeline: value("timeline"),
          details: value("details"),
        }),
      });
      if (!response.ok) {
        setError(response.status === 400
          ? "Check the details you entered and try again."
          : "We couldn’t confirm your submission. Your details are still here. Please try again.");
        return;
      }
      const result = await response.json();
      if (result?.reference !== requestId.current) throw new Error("Unexpected submission response");
      setReceipt(requestId.current);
    } catch {
      setError("We couldn’t confirm your submission. Please try again.");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return (
    <div className="brief-panel">
      <div className="brief-panel-heading">
        <h2>Tell us about your project</h2>
        <p>A few details will help us understand what you need.</p>
      </div>
      {receipt ? (
        <section ref={confirmation} tabIndex={-1} className="brief-result" aria-labelledby="brief-result-title">
          <h2 id="brief-result-title"><Check aria-hidden size={20} /> Inquiry received</h2>
          <p>Thanks for getting in touch. Our team will review your inquiry and reply to the email you provided.</p>
          <p className="inquiry-reference">Reference <code>{receipt}</code></p>
        </section>
      ) : (
        <form onSubmit={submitInquiry} onChange={() => { requestId.current = ""; setError(""); }} aria-busy={submitting}>
          <fieldset disabled={submitting}>
            <div className="form-grid">
              <label htmlFor="brief-name">Your name<input id="brief-name" name="name" autoComplete="name" maxLength={120} required /></label>
              <label htmlFor="brief-email">Work email<input id="brief-email" name="email" type="email" autoComplete="email" maxLength={254} required /></label>
            </div>
            <label htmlFor="brief-company">Company <span className="optional">Optional</span><input id="brief-company" name="company" autoComplete="organization" maxLength={160} /></label>
            <div className="form-grid">
              <label htmlFor="brief-service">What do you need?
                <select id="brief-service" name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>
                  {serviceOptions.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}
                  <option value="">Not sure yet</option>
                </select>
              </label>
              <label htmlFor="brief-timeline">Target timeline
                <select id="brief-timeline" name="timeline" defaultValue="Open to discussion">
                  {inquiryTimelines.map((timeline) => <option key={timeline}>{timeline}</option>)}
                </select>
              </label>
            </div>
            <label htmlFor="brief-details">What would you like to achieve?
              <textarea id="brief-details" name="details" rows={5} maxLength={1500} required aria-describedby="brief-details-hint" placeholder="What’s the problem, and what would a good result look like?" />
            </label>
            <p id="brief-details-hint" className="field-hint">Include existing systems or a target launch date if they’re relevant.</p>
          </fieldset>
          <button type="submit" disabled={!ready || submitting || !endpoint} className="button button-primary">
            {submitting ? "Sending inquiry…" : "Send project inquiry"}
          </button>
          {!endpoint && <p className="brief-note">The online form is currently unavailable.</p>}
          {error && <p className="form-status" role="alert">{error}</p>}
          <noscript>Enable JavaScript to send your project inquiry.</noscript>
        </form>
      )}
    </div>
  );
}
