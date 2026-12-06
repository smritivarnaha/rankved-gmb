"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";

export const PLAN_OPTIONS = [
  "Starter ($50/mo)",
  "Growth ($70/mo)",
  "Agency Pro ($99/mo)",
  "Custom / General Inquiry",
] as const;

interface PlanInquiryFormProps {
  defaultPlan?: string;
  sourcePage?: string;
  showMessage?: boolean;
  showEmail?: boolean;
  submitLabel?: string;
  onSuccess?: () => void;
}

export function PlanInquiryForm({
  defaultPlan = "Growth ($70/mo)",
  sourcePage = "",
  showMessage = false,
  showEmail = true,
  submitLabel = "Request Plan & Get Started",
  onSuccess,
}: PlanInquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState(defaultPlan);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPlan(defaultPlan);
  }, [defaultPlan]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email: email || undefined,
          plan,
          message: message || undefined,
          sourcePage: sourcePage || (typeof window !== "undefined" ? window.location.pathname : ""),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Please check your details and try again.");
        setLoading(false);
        return;
      }
      setSubmitted(true);
      setLoading(false);
      onSuccess?.();
    } catch {
      setError("Network error while submitting. Please try again.");
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="lp-inquiry-success">
        <div className="lp-inquiry-success-icon">
          <CheckCircle2 size={28} />
        </div>
        <h3>Request Received!</h3>
        <p>
          Thank you, <strong>{name}</strong>. We received your inquiry for{" "}
          <strong>{plan}</strong> and will contact you at <strong>{phone}</strong> shortly to activate your Local Panda GMB Manager workspace.
        </p>
        <button
          type="button"
          className="lp-btn lp-btn-sm lp-btn-outline"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
            setEmail("");
            setMessage("");
          }}
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="lp-inquiry-form">
      {error && <div className="lp-inquiry-error">{error}</div>}

      <div className="lp-form-field">
        <label className="lp-form-label" htmlFor="inq-name">
          Full Name *
        </label>
        <input
          id="inq-name"
          type="text"
          required
          className="lp-form-input"
          placeholder="Your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="lp-form-field">
        <label className="lp-form-label" htmlFor="inq-phone">
          Phone / WhatsApp Number *
        </label>
        <input
          id="inq-phone"
          type="tel"
          required
          className="lp-form-input"
          placeholder="+1 555 019 2834 or +91 98260..."
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div className="lp-form-field">
        <label className="lp-form-label" htmlFor="inq-plan">
          Choose Your Plan *
        </label>
        <select
          id="inq-plan"
          className="lp-form-input"
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
        >
          {PLAN_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {showEmail && (
        <div className="lp-form-field">
          <label className="lp-form-label" htmlFor="inq-email">
            Work Email (optional)
          </label>
          <input
            id="inq-email"
            type="email"
            className="lp-form-input"
            placeholder="you@yourclinic.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      )}

      {showMessage && (
        <div className="lp-form-field">
          <label className="lp-form-label" htmlFor="inq-msg">
            Number of Profiles or Questions (optional)
          </label>
          <textarea
            id="inq-msg"
            rows={3}
            className="lp-form-input lp-form-textarea"
            placeholder="Tell us how many Google Business Profiles you manage..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
      )}

      <button type="submit" disabled={loading} className="lp-btn lp-btn-primary lp-btn-full">
        {loading ? (
          <>
            <Loader2 size={16} className="lp-spin" /> Submitting...
          </>
        ) : (
          <>
            {submitLabel} <ArrowRight size={15} />
          </>
        )}
      </button>
    </form>
  );
}
