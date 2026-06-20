"use client";

import { useState } from "react";

/**
 * Working contact form powered by Web3Forms (no backend required).
 *
 * Setup: create a free access key at https://web3forms.com (enter your email),
 * then set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local and in Vercel → Project →
 * Settings → Environment Variables. The key is safe to expose in the browser.
 */
type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("error");
      setFeedback(
        "Form isn't connected yet — please email me directly at hmphrydmphy@gmail.com."
      );
      return;
    }

    setStatus("loading");
    setFeedback("");

    const data = new FormData(form);
    data.append("access_key", accessKey);
    data.append("subject", "New message from humps.pro");
    data.append("from_name", "humps.pro contact form");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        setFeedback("Thanks — your message is on its way. I'll get back to you soon.");
        form.reset();
      } else {
        setStatus("error");
        setFeedback(json.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Please email me directly at hmphrydmphy@gmail.com.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Honeypot — hidden field bots fill in, humans don't */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        style={{ display: "none" }}
        aria-hidden="true"
      />

      <input
        className="field"
        type="text"
        name="name"
        placeholder="Your Name *"
        required
        disabled={status === "loading"}
      />
      <input
        className="field"
        type="email"
        name="email"
        placeholder="Your Email *"
        required
        disabled={status === "loading"}
      />
      <input
        className="field"
        type="tel"
        name="phone"
        placeholder="Your Phone"
        disabled={status === "loading"}
      />
      <textarea
        className="field"
        name="message"
        placeholder="Your Message *"
        required
        rows={5}
        disabled={status === "loading"}
      />

      <button
        type="submit"
        className="btn-primary text-center"
        disabled={status === "loading"}
        style={{ opacity: status === "loading" ? 0.6 : 1, cursor: status === "loading" ? "wait" : "pointer" }}
      >
        {status === "loading" ? "Sending…" : "Send Message"}
      </button>

      {status !== "idle" && status !== "loading" && (
        <p
          role="status"
          className="font-label"
          style={{
            fontSize: "0.68rem",
            lineHeight: 1.6,
            color: status === "success" ? "var(--accent)" : "#c0392b",
          }}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
