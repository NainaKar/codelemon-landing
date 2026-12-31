"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EXTERNAL_URLS, SITE_META } from "@/config/site";
import { REF_CONTACT_CHANNELS } from "@/data/reference-content";

const ROLES = ["Student", "Recruiter", "College"] as const;
type Role = (typeof ROLES)[number];

export function RefContact() {
  const [role, setRole] = useState<Role>("Student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message before sending.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setError(null);
    setSubmitted(false);
  };

  return (
    <section
      className="cl-contact-sec"
      id="contact-section"
      data-gsap="contact"
      aria-labelledby="cl-contact-heading"
    >
      <div className="cl-wrap">
        <div className="cl-contact-grid">
          <div data-gsap="contact-left">
            <p className="cl-section-kicker">Contact</p>
            <h2 id="cl-contact-heading" className="cl-h2">
              Let&apos;s Talk
              <br />
              Placements.
            </h2>
            <p className="cl-contact-lead">
              Whether you are preparing for your next interview, hiring fresh
              talent, or running campus placements, pick the right channel below
              or leave a note.
            </p>

            <div className="cl-contact-channels">
              {REF_CONTACT_CHANNELS.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cl-contact-channel"
                  data-gsap="contact-channel"
                >
                  <div>
                    <div
                      className="cl-contact-dot"
                      style={{ background: ch.accent }}
                      aria-hidden="true"
                    />
                    <h3>{ch.title}</h3>
                    <p>{ch.description}</p>
                  </div>
                  <span className="cl-contact-channel-cta">
                    {ch.ctaLabel}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>

            <p className="cl-contact-note">
              Direct email: {SITE_META.contactEmailPlaceholder}.
            </p>
          </div>

          <div className="cl-contact-form-card" data-gsap="contact-right">
            <h3>Send a message</h3>
            <p>
              Tell us how you plan to use Codelemon and we&apos;ll help point you
              to the right workflow.
            </p>

            {submitted ? (
              <div className="cl-form-success" role="status">
                <CheckCircle2
                  size={28}
                  style={{ color: "var(--cl-green)", marginBottom: 10 }}
                  aria-hidden="true"
                />
                <h4>Message preview captured</h4>
                <p>
                  Thanks, {name.trim()} ({role}). This landing page has no
                  backend connected yet, so nothing was emailed externally.
                  Continue directly on the live Codelemon platform or connect
                  your form handler later.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  <a
                    href={EXTERNAL_URLS.contact}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cl-btn cl-btn-amber"
                  >
                    Open live platform
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="cl-btn"
                    style={{ background: "rgba(255,255,255,0.14)" }}
                    onClick={resetForm}
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div
                  className="cl-role-pills"
                  role="group"
                  aria-label="I am a"
                >
                  {ROLES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`cl-role-pill${role === item ? " is-active" : ""}`}
                      aria-pressed={role === item}
                      onClick={() => setRole(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <div className="cl-field-row">
                  <div className="cl-field">
                    <label htmlFor="cl-name">Full name</label>
                    <input
                      id="cl-name"
                      type="text"
                      placeholder="Your name"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="cl-field">
                    <label htmlFor="cl-email">Email address</label>
                    <input
                      id="cl-email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="cl-field">
                  <label htmlFor="cl-message">Message</label>
                  <textarea
                    id="cl-message"
                    rows={4}
                    placeholder={`Hi Codelemon team, I'm a ${role.toLowerCase()} looking to...`}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {error && (
                  <p className="cl-form-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="cl-btn cl-btn-purple" style={{ width: "100%" }}>
                  Send Message
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
